/* harpoon of the Rust Elder, readability pass of 6 Nov 2026 (docs/decisions/2026-11-06-ch2-lisibilite-voix-ancien-phare.md). PROVISIONAL, to tune by eye:
   stick  delay before the recall = old 1 s x .75; gap  between the two plank shocks = old .35 + .15 s (seconds, no multiplier);
   nail   two rusty nails sticking out of the plank (n = 1 upper, 2 lower): r = thickness and len = length (px), off = place along the plank (share of its length), dir = direction (towards the Watcher), rafter / rdir = the same on the ceiling plank, glow = halo (px), lead = it lights up this many s before its shock */
const HARPOON_FX={stick:.75,gap:.5,nail:{r:4,len:26,off:.3,dir:{x:-.97,y:-.24},rafter:[.5,.8],rdir:{x:-.35,y:.94},glow:34,lead:.35}};
/* ---------- boss 1: the Rust King ---------- */
const LIS2={on:true,fr:[],
  glowIn(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)},
  set(){for(const f of LIS2.fr)try{f()}catch(e){}}};
function bronze(x0,x1){const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,'#0c1714');g.addColorStop(.38,'#3f7466');g.addColorStop(.55,'#2a5148');g.addColorStop(1,'#09120f');return g}
function jag(x0,x1,y,n,h,R){for(let i=0;i<=n;i++){const t=i/n;ctx.lineTo(lerp(x0,x1,t),y+(i%2?-h*(.4+R()*.6):0))}}
function drawAnchor(hx,hy,c,s,glowA){
  const px=-s,py=c,L=300;
  const at=(d,p)=>[hx+c*d+px*p,hy+s*d+py*p];
  const cr=at(L,0);
  // shaft
  ctx.lineCap='round';
  ctx.strokeStyle='#160f0a';ctx.lineWidth=17;ctx.beginPath();ctx.moveTo(...at(-26,0));ctx.lineTo(...cr);ctx.stroke();
  ctx.strokeStyle='#5c3a24';ctx.lineWidth=11;ctx.stroke();
  ctx.strokeStyle='rgba(190,120,70,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(...at(-20,-3));ctx.lineTo(...at(L-10,-3));ctx.stroke();
  // ring
  ctx.strokeStyle='#2a1c12';ctx.lineWidth=7;ctx.beginPath();ctx.arc(...at(-38,0),13,0,Math.PI*2);ctx.stroke();
  // stock
  ctx.strokeStyle='#1d140d';ctx.lineWidth=12;ctx.beginPath();ctx.moveTo(...at(18,-46));ctx.lineTo(...at(18,46));ctx.stroke();
  ell(...at(18,-48),7,7,'#3b281a');ell(...at(18,48),7,7,'#3b281a');
  // arms + flukes
  for(const sd of[-1,1]){
    ctx.strokeStyle='#160f0a';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(...cr);ctx.quadraticCurveTo(...at(L+6,sd*58),...at(L-62,sd*78));ctx.stroke();
    ctx.strokeStyle='#5c3a24';ctx.lineWidth=9;ctx.stroke();
    const tip=at(L-118,sd*86),b1=at(L-50,sd*66),b2=at(L-64,sd*100);
    ctx.fillStyle='#2a1c12';ctx.beginPath();ctx.moveTo(...tip);ctx.lineTo(...b1);ctx.lineTo(...at(L-58,sd*76));ctx.lineTo(...b2);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(220,170,120,.3)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(...tip);ctx.lineTo(...b2);ctx.stroke();
  }
  // crown spike
  ctx.fillStyle='#2a1c12';ctx.beginPath();ctx.moveTo(...at(L+30,0));ctx.lineTo(...at(L-4,-12));ctx.lineTo(...at(L-4,12));ctx.fill();
  // barnacles + glowing rust seams
  const R=mulberry(5);for(let i=0;i<10;i++){const p=at(40+R()*240,(R()-.5)*8);ell(p[0],p[1],2+R()*2.5,2+R()*2,'#b7ad92')}
  if(glowA>0)glow(...cr,70,'rgba(170,235,220,.85)',glowA);
  return cr;
}
function seg(x0,y0,x1,y1,w){ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.strokeStyle='#0a110d';ctx.lineWidth=w+5;ctx.stroke();ctx.strokeStyle='#36574a';ctx.lineWidth=w;ctx.stroke();
  const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
  ctx.strokeStyle='rgba(170,210,190,.22)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0+nx*w*.28,y0+ny*w*.28);ctx.lineTo(x1+nx*w*.28,y1+ny*w*.28);ctx.stroke();
  ctx.strokeStyle='#0d1712';ctx.lineWidth=3;for(const t of[.3,.65]){const cx=x0+dx*t,cy=y0+dy*t;ctx.beginPath();ctx.moveTo(cx+nx*w*.6,cy+ny*w*.6);ctx.lineTo(cx-nx*w*.6,cy-ny*w*.6);ctx.stroke()}}
function fist(x,y){ell(x,y,13,12,'#0a110d');ell(x,y,11,10,'#2f4a3e');ell(x-3,y-3,4,3,'rgba(170,210,190,.3)')}
/* ---------- the Rust Elder in phase II: the drawing of maquette A15 (docs/decisions/da/maquette-a15-ancien.html), piece by piece ----------
   Drawn on its own layers (the maquette's "calques": fixed rust strokes stamped over the pieces, a light rim on the two edges facing the lights),
   then blitted into the scene. Local frame: x = 0 at the body centre, y = 0 on the ground. A mechanism: it does not breathe.
   Gestures, timings, impact points are the game's (anim1, S.clapTip, S.harpTip, S.harpHand, S.kingHead): only the drawing changes. */
const AN15=(()=>{
const K=1.2,RX0=-720,RY0=-470,RW=1260,RH=540,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const P=d=>new Path2D(d);
const HT='#6ff0ff';
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(...s));return g}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function pc(c,d,fill,plans=[],ao=8){const p=P(d);c.save();c.globalCompositeOperation='source-atop';c.shadowColor='rgba(5,0,14,.9)';c.shadowBlur=ao*K;c.shadowOffsetY=2.5*K;c.fillStyle='rgba(8,0,18,.75)';c.fill(p);c.restore();
 c.fillStyle=fill;c.fill(p);c.save();c.clip(p);plans.forEach(([d2,col,f])=>{c.save();if(f)c.filter=`blur(${f*K}px)`;c.fillStyle=col;c.fill(P(d2));c.restore()});c.restore();return p}
/* pré-rendu (planche boss-pre-rendus, 20 déc.) : chaque pièce rigide est cuite UNE fois dans son repère, avec à part son calque d'ombre
   (tout ce qu'elle pose en source-atop sur les pièces déjà là : ombre portée, lueurs, coulures), puis seulement placée à chaque image.
   put(c,clé,fn) : fn(c) dessine la pièce dans le repère courant (même dessin qu'avant) ; SPR.on=false redonne le dessin vectoriel à chaque image */
const SPR={on:true,m:new Map(),BX:-700,BY:-640,BW:1400,BH:920};
function atopOnly(c){const draw=new Set(['fill','stroke','fillRect','strokeRect','drawImage','fillText']);
  return new Proxy(c,{get(t,k){const v=t[k];if(typeof v!=='function')return v;if(!draw.has(k))return v.bind(t);
    return(...a)=>{if(t.globalCompositeOperation!=='source-atop')return;t.globalCompositeOperation='source-over';t[k](...a);t.globalCompositeOperation='source-atop'}},
    set(t,k,v){t[k]=v;return true}})}
function crop(e,x){const W=e.width,H=e.height,d=new Uint32Array(x.getImageData(0,0,W,H).data.buffer);let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++){const r=y*W;let a=-1,b=-1;for(let i=0;i<W;i++)if(d[r+i]>>>24){a=i;break}if(a<0)continue;for(let i=W-1;i>=a;i--)if(d[r+i]>>>24){b=i;break}
    if(a<x0)x0=a;if(b>x1)x1=b;if(y<y0)y0=y;y1=y}
  if(x1<0)return null;const o=document.createElement('canvas');o.width=x1-x0+1;o.height=y1-y0+1;o.getContext('2d').drawImage(e,-x0,-y0);
  return{e:o,x:SPR.BX+x0/K,y:SPR.BY+y0/K,w:o.width/K,h:o.height/K}}
function bake(fn){const e=document.createElement('canvas');e.width=Math.round(SPR.BW*K);e.height=Math.round(SPR.BH*K);const x=e.getContext('2d',{willReadFrequently:true});
  const one=px=>{x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,e.width,e.height);x.setTransform(K,0,0,K,-SPR.BX*K,-SPR.BY*K);x.save();fn(px?atopOnly(x):x);x.restore();x.setTransform(1,0,0,1,0,0);return crop(e,x)};
  const s={g:one(false),a:one(true)};e.width=e.height=1;return s}
function put(c,key,fn){if(!SPR.on){c.save();fn(c);c.restore();return}let s=SPR.m.get(key);if(!s){s=bake(fn);SPR.m.set(key,s)}
  if(s.a){const o=c.globalCompositeOperation;c.globalCompositeOperation='source-atop';c.drawImage(s.a.e,s.a.x,s.a.y,s.a.w,s.a.h);c.globalCompositeOperation=o}
  if(s.g)c.drawImage(s.g.e,s.g.x,s.g.y,s.g.w,s.g.h);
  if(SPR.sh)SPR.sh.push([c.getTransform(),s]);
  const b=SPR.bb;if(b){const m=c.getTransform();for(const q of [s.g,s.a])if(q)for(const[u,v]of[[q.x,q.y],[q.x+q.w,q.y],[q.x,q.y+q.h],[q.x+q.w,q.y+q.h]]){const X=m.a*u+m.c*v+m.e,Y=m.b*u+m.d*v+m.f;
    if(X<b[0])b[0]=X;if(Y<b[1])b[1]=Y;if(X>b[2])b[2]=X;if(Y>b[3])b[3]=Y}}}
function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}
function chaine(c,p,n,s,col,hi){const f=u=>{const v=1-u;return [0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n),plat=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));
 c.strokeStyle='#14091a';c.lineWidth=s*.72;c.beginPath();c.ellipse(0,0,s,plat?s*.66:s*.15,0,0,TAU);c.stroke();c.strokeStyle=col;c.lineWidth=s*.4;c.stroke();c.strokeStyle=hi;c.lineWidth=s*.13;c.beginPath();c.ellipse(0,-.6,s,plat?s*.66:s*.15,0,Math.PI*1.05,Math.PI*1.75);c.stroke();c.restore();q=r}}
const FE='#2b1d20',FE_F='#1b1318',RLIT='rgba(206,112,66,.34)',RLIT2='rgba(224,134,80,.22)',ARM_='rgba(0,2,10,.5)',VG='rgba(84,160,142,.42)';
function riv(c,l,r=2.4){l.forEach(([x,y])=>{c.fillStyle='#0c0709';c.beginPath();c.arc(x,y+1,r+.6,0,TAU);c.fill();c.fillStyle='#a8765c';c.beginPath();c.arc(x-.4,y-.4,r*.75,0,TAU);c.fill()})}
function coul(c,l){c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';l.forEach(([x,y,h,w,col])=>{c.strokeStyle=col||'rgba(150,70,38,.5)';c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y+h*.5,x-1,y+h);c.stroke()});c.restore()}
function berniques(c,x,y,rx,ry,n,seed){const r=rnd(seed);for(let i=0;i<n;i++){const px=x+(r()-.5)*rx,py=y+(r()-.5)*ry,s=1.6+r()*3.4;pc(c,`M${px-s} ${py+s*.6}L${px-s*.45} ${py-s*.7}L${px+s*.45} ${py-s*.7}L${px+s} ${py+s*.6}Z`,'#8d8574',[],3);c.fillStyle='#1c1512';c.beginPath();c.ellipse(px,py-s*.65,s*.4,s*.2,0,0,TAU);c.fill()}}
/* l'ancre dans le dos : pattes en crochets, pointes barbelées */
function ancre(c){
  const a=[134,-370],b=[-46,-80];
  tr(c,`M${a}L${b}`,'#120a0c',22);tr(c,`M${a}L${b}`,'#4a2a20',15);tr(c,`M${a[0]-5} ${a[1]-3}L${b[0]-5} ${b[1]-3}`,'rgba(226,140,86,.55)',2.4);
  tr(c,`M${a[0]+14} ${a[1]-20}m-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0`,'#120a0c',12);tr(c,`M${a[0]+14} ${a[1]-20}m-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0`,'#4a2a20',6.5);
  tr(c,'M80 -366L168 -312','#120a0c',17);tr(c,'M80 -366L168 -312','#432620',10);
  [[80,-366],[168,-312]].forEach(([x,y])=>pc(c,`M${x-10} ${y}a10 10 0 1 0 20 0a10 10 0 1 0 -20 0`,'#3a2220',[[`M${x-10} ${y}Q${x} ${y-12} ${x+10} ${y}Z`,RLIT]],3));
  /* bras de l'ancre : un large croissant */
  pc(c,'M-166 -156C-170 -84 -124 -32 -44 -46C30 -4 130 4 198 -48L214 -76C176 -22 64 -26 -30 -80C-96 -62 -138 -92 -148 -160Z',lg(c,-150,-150,100,10,[[0,'#693a29'],[1,'#2c1a20']]),[['M-166 -156C-170 -84 -124 -32 -44 -46C30 -4 130 4 198 -48L196 -40C130 18 30 12 -44 -30C-130 -16 -176 -80 -166 -140Z',RLIT],['M-148 -160C-138 -92 -96 -62 -30 -80C64 -26 176 -22 214 -76L204 -70C160 -36 66 -40 -30 -96C-90 -78 -128 -104 -138 -156Z',ARM_]],8);
  /* pattes : fers de lance barbelés */
  pc(c,'M-168 -212L-134 -154L-150 -158L-142 -122L-164 -144L-190 -118L-183 -160L-202 -150Z','#4e2d24',[['M-168 -212L-183 -160L-202 -150Z',RLIT],['M-168 -212L-164 -144L-142 -122L-150 -158L-134 -154Z',ARM_]],8);
  pc(c,'M240 -122L238 -52L224 -64L224 -26L206 -56L178 -40L192 -72L172 -76Z','#4e2d24',[['M240 -122L192 -72L172 -76Z',RLIT],['M240 -122L206 -56L224 -26L224 -64L238 -52Z',ARM_]],8);
  tr(c,'M-168 -210L-185 -160M-168 -210L-136 -156M240 -120L174 -76M240 -120L237 -55M-163 -154C-164 -84 -122 -36 -46 -46','rgba(255,196,146,.8)',1.4);
  berniques(c,-116,-52,46,18,7,61);coul(c,[[-134,-88,26,4,VG],[-92,-46,22,3,VG],[150,-26,22,3,VG],[20,-186,40,3]]);}
/* jambe : trois colliers empilés sur un pied en lèvre de cloche */
function jambe(c,x,y,s,loin){c.save();c.translate(x,y);c.scale(s,s);const f=loin?FE_F:FE;
  /* pied */
  pc(c,'M-34 -34C-38 -24 -48 -16 -58 -4L-56 6L-38 1L-30 8L-8 3L6 9L26 3L42 8L50 -2C40 -14 34 -22 32 -34Q0 -46 -34 -34Z',lg(c,-55,-30,45,0,[[0,loin?'#34201f':'#4e2d24'],[1,'#150e14']]),[['M-34 -34C-38 -24 -48 -16 -58 -4L-40 -9C-32 -18 -24 -28 -18 -38Z',RLIT],['M18 -40C26 -22 36 -10 50 -2L42 8L24 -2Z',ARM_]],10);
  tr(c,'M-52 -7Q-4 -24 45 -7','rgba(8,3,6,.85)',3);riv(c,[[-36,-12],[-8,-18],[22,-15]],2.2);
  [[0,-36,31],[1,-64,28],[2,-91,30]].forEach(([k,yy,w])=>{
    pc(c,`M${-w} ${yy}C${-w-6} ${yy-8} ${-w-4} ${yy-18} ${-w+2} ${yy-24}Q0 ${yy-38} ${w-2} ${yy-24}C${w+5} ${yy-17} ${w+6} ${yy-8} ${w} ${yy}Q0 ${yy-14} ${-w} ${yy}Z`,lg(c,-w,0,w,0,[[0,loin?'#30201f':'#4a2b23'],[.45,f],[1,'#120c12']]),
      [[`M${-w} ${yy}C${-w-6} ${yy-8} ${-w-4} ${yy-18} ${-w+2} ${yy-24}L${-w+15} ${yy-29}Q${-w+7} ${yy-17} ${-w+12} ${yy-5}Z`,RLIT],[`M${w*.35} ${yy-34}L${w-2} ${yy-24}C${w+6} ${yy-15} ${w+5} ${yy-7} ${w} ${yy}L${w*.4} ${yy-8}Z`,ARM_]],9);
    tr(c,`M${-w+1} ${yy-3}Q0 ${yy-16} ${w-1} ${yy-3}`,'rgba(6,2,5,.8)',3);tr(c,`M${-w+3} ${yy-23}Q0 ${yy-36} ${w-3} ${yy-23}`,'rgba(255,174,122,.45)',1.3);riv(c,[[-w*.55,yy-17],[w*.2,yy-21]],2)});
  coul(c,[[-14,-112,34,4],[12,-86,30,3,VG],[-22,-60,24,3]]);c.restore()}
/* une cloche-étage, bouche en bas, vue d'en bas : on voit l'intérieur de la lèvre */
function etage(c,cx,y,w,h,col,seed){
  const bot=`M${cx-w} ${y}Q${cx} ${y-26} ${cx+w} ${y}`;
  pc(c,`${bot}Q${cx} ${y+17} ${cx-w} ${y}Z`,'#0b0609',[],10);                      /* le creux */
  c.save();c.globalCompositeOperation='source-atop';(LIS2.on?LIS2.glowIn:glow)(c,cx-12,y,w*.7,'80,225,255',.38);c.restore();
  const r=rnd(seed);let dents=`L${cx+w-6} ${y+3}`;const n=9;for(let i=n-1;i>0;i--){const x=cx-w+2*w*i/n,yy=y-26*(1-Math.pow(2*i/n-1,2))*.5;dents+=`L${x+6} ${yy-4}L${x} ${yy+1+r()*4.5}L${x-7} ${yy-5}`}
  const d=`M${cx-w} ${y}C${cx-w+9} ${y-12} ${cx-w*.82} ${y-h*.62} ${cx-w*.64} ${y-h}Q${cx} ${y-h-24} ${cx+w*.64} ${y-h}C${cx+w*.82} ${y-h*.62} ${cx+w-9} ${y-12} ${cx+w} ${y}${dents}L${cx-w+5} ${y+3}Z`;
  const p=pc(c,d,lg(c,cx-w,y-h,cx+w*.7,y,[[0,col],[.5,'#2a1b1f'],[1,'#150d13']]),
    [[`M${cx-w} ${y}C${cx-w+9} ${y-12} ${cx-w*.82} ${y-h*.62} ${cx-w*.64} ${y-h}L${cx-w*.34} ${y-h-12}C${cx-w*.52} ${y-h*.6} ${cx-w*.62} ${y-26} ${cx-w*.66} ${y-9}Z`,RLIT],
     [`M${cx+w*.3} ${y-h-16}L${cx+w*.64} ${y-h}C${cx+w*.82} ${y-h*.62} ${cx+w-9} ${y-12} ${cx+w} ${y}L${cx+w*.45} ${y-16}C${cx+w*.52} ${y-h*.5} ${cx+w*.45} ${y-h*.8} ${cx+w*.3} ${y-h-16}Z`,ARM_]],14);
  /* cordons de fonte */
  tr(c,`M${cx-w*.92} ${y-13}Q${cx} ${y-38} ${cx+w*.92} ${y-13}`,'rgba(8,3,6,.85)',3.4);tr(c,`M${cx-w*.92} ${y-15.5}Q${cx} ${y-40.5} ${cx+w*.92} ${y-15.5}`,'rgba(255,170,118,.36)',1.2);
  tr(c,`M${cx-w*.7} ${y-h+4}Q${cx} ${y-h-19} ${cx+w*.7} ${y-h+4}`,'rgba(8,3,6,.7)',2.4);
  const l=[];for(let i=0;i<9;i++)l.push([cx+(r()-.5)*w*1.7,y-h+r()*h*.4,14+r()*30,2+r()*4,i%3?undefined:VG]);c.save();c.clip(p);coul(c,l);c.restore();}
/* cloche d'épaule : large, penchée, incrustée */
function epaule(c,x,y,a,s,loin){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
  tr(c,'M-9 -58a9 9 0 0 1 18 0','#120a0c',10);tr(c,'M-9 -58a9 9 0 0 1 18 0','#4a2c24',5);
  pc(c,'M-47 8Q0 -12 47 8Q0 24 -47 8Z','#0b0609',[],8);
  pc(c,'M-49 9C-38 -2 -40 -20 -33 -40Q-24 -62 0 -62Q24 -62 33 -40C40 -20 38 -2 49 9L34 5L28 15L18 3L6 8L-4 1L-14 12L-22 3L-34 7L-39 14Z',lg(c,-44,-55,36,10,[[0,loin?'#43292a':'#693a29'],[.55,'#2c1c20'],[1,'#150c12']]),
    [['M-49 9C-38 -2 -40 -20 -33 -40Q-24 -62 0 -62Q-18 -52 -21 -30C-24 -14 -24 -4 -28 2Z',RLIT],['M14 -60Q30 -54 33 -40C40 -20 38 -2 49 9L22 0C26 -26 22 -46 14 -60Z',ARM_]],12);
  tr(c,'M-39 -7Q0 -24 39 -7','rgba(8,3,6,.85)',3.2);tr(c,'M-39 -9.5Q0 -26.5 39 -9.5','rgba(255,170,118,.4)',1.2);riv(c,[[-24,-23],[0,-28],[23,-23]]);
  coul(c,[[-14,-50,34,5],[8,-34,30,3,VG],[24,-26,26,3]]);c.restore()}
function harponArt(c){
  /* harpon : hampe, fer à ardillons */
  tr(c,'M-130 -214L-222 -52','#120a0c',13);tr(c,'M-130 -214L-222 -52','#52301f',8);tr(c,'M-133 -214L-224 -55','rgba(232,150,92,.55)',1.6);
  tr(c,'M-130 -214m-8 -5a9 9 0 1 0 14 -10','#3a2420',5);
  pc(c,'M-248 -6L-244 -56L-236 -46L-236 -78L-222 -56L-214 -52L-196 -66L-204 -40L-194 -42Z',lg(c,-248,-6,-200,-70,[[0,'#a8765c'],[.35,'#4e2d24'],[1,'#1e1216']]),[['M-248 -6L-214 -52L-196 -66L-204 -40Z',ARM_]],6);
  tr(c,'M-248 -6L-244 -56L-236 -47L-236 -77L-223 -57','rgba(255,214,170,.85)',1.3);
}
function ancreTenue(c,h,T){c.save();c.translate(h[0],h[1]);c.rotate(T.phi-Math.atan2(282,-120));c.scale(T.s,T.s);c.translate(-100,312);put(c,'ancre',ancre);c.restore()}
function nearFist(c){
  ['M92 -86l22 -4 4 34q-3 12 -13 12t-14 -12Z','M115 -92l23 0 2 40q-3 12 -13 12t-12 -12Z','M139 -90l22 5 -1 33q-4 11 -13 10t-11 -13Z'].forEach((d,i)=>pc(c,d,['#3a2423','#332022','#2a1a1f'][i],[[d,`rgba(206,112,66,${.22-i*.06})`]],8));
  tr(c,'M93 -68l24 -2M117 -68l22 1M138 -67l22 3','rgba(8,3,6,.8)',2.6);
  /* l'anneau de chaîne au poignet */
  tr(c,'M96 -92Q130 -106 168 -80','#12090c',10);tr(c,'M96 -92Q130 -106 168 -80','#7c4c38',5);
}
function brasProche(c,T){const seg=(d,l,col)=>{pc(c,d,col||FE_F,l,12)};const S=[99,-236],L1=62.6,L2=112;let a1=Math.atan2(56,28),a2=Math.PI/2,h=null;
 if(T){const dx=T.h[0]-S[0],dy=T.h[1]-S[1],d=Math.max(L2-L1+4,Math.min(L1+L2-.4,Math.hypot(dx,dy))),a=Math.atan2(dy,dx);a1=a-Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));h=[S[0]+Math.cos(a)*d,S[1]+Math.sin(a)*d];
  a2=Math.atan2(h[1]-S[1]-Math.sin(a1)*L1,h[0]-S[0]-Math.cos(a1)*L1);}
 const E=[S[0]+Math.cos(a1)*L1,S[1]+Math.sin(a1)*L1],haut=f=>{c.save();c.translate(S[0],S[1]);c.rotate(a1-Math.atan2(56,28));c.translate(-S[0],-S[1]);f();c.restore()},bas=f=>{c.save();c.translate(E[0],E[1]);c.rotate(a2-Math.PI/2);c.translate(-127,180);f();c.restore()};
  /* épaule proche : joug riveté pris dans le torse, pivot, puis le bras */
  put(c,'joug',c=>{pc(c,'M30 -270Q76 -276 112 -256L122 -232L104 -212Q70 -226 36 -224Z',lg(c,30,-272,115,-215,[[0,'#5c3427'],[1,'#22151b']]),[['M30 -270Q76 -276 112 -256L110 -249Q74 -266 32 -261Z',RLIT]],12);
  tr(c,'M40 -247Q74 -250 102 -236','rgba(8,3,6,.85)',3);riv(c,[[46,-260],[68,-261],[46,-235]],3)});
 haut(()=>put(c,'haut',c=>{const seg=(d,l,col)=>{pc(c,d,col||FE_F,l,12)};
  seg('M80 -250C116 -248 144 -218 148 -184L102 -172C100 -196 88 -212 70 -220Z',[['M80 -250C116 -248 144 -218 148 -184L136 -181C130 -212 108 -236 76 -240Z',RLIT2]],FE);
  pc(c,'M72 -236a27 27 0 1 0 54 0a27 27 0 1 0 -54 0',lg(c,76,-262,122,-212,[[0,'#693a29'],[1,'#1c1016']]),[['M72 -236Q80 -268 118 -256Q88 -254 84 -226Z',RLIT]],12);
  riv(c,[[99,-236]],7);riv(c,[[84,-248],[115,-248],[84,-223],[115,-223]],2);
 }));
 bas(()=>put(c,'basA',c=>{
  pc(c,'M100 -180a27 27 0 1 0 54 0a27 27 0 1 0 -54 0',lg(c,105,-205,150,-155,[[0,'#5c3427'],[1,'#1c1016']]),[['M100 -180Q108 -212 144 -202Q116 -200 112 -170Z',RLIT]],12);riv(c,[[127,-180]],7);
  pc(c,'M108 -166C108 -144 100 -122 96 -102L166 -92C166 -122 160 -150 148 -166Q128 -176 108 -166Z',lg(c,100,-170,165,-95,[[0,'#56301f'],[.5,'#2c1b1f'],[1,'#160d13']]),[['M108 -166C108 -144 100 -122 96 -102L112 -100C114 -126 120 -148 126 -171Z',RLIT],['M148 -166C160 -150 166 -122 166 -92L142 -95C146 -124 142 -150 134 -170Z',ARM_]],16);
  pc(c,'M90 -110Q130 -124 172 -100L170 -78Q130 -100 88 -88Z','#4a2a22',[['M90 -110Q130 -124 172 -100L171 -94Q130 -117 89 -103Z','rgba(255,168,112,.55)']],8);riv(c,[[104,-100],[130,-104],[157,-95]],3);
 }));
 if(T&&T.devant)ancreTenue(c,h,T);
 bas(()=>put(c,OM.fist?'basB0':'basB1',c=>{
  if(!OM.fist)nearFist(c);
  coul(c,[[122,-160,44,5],[146,-140,34,3,VG]]);
 }));
 {const q=[E[0]+Math.cos(a2)*104,E[1]+Math.sin(a2)*104];chaine(c,[[q[0]+14,q[1]],[q[0]+26,q[1]+20],[q[0]+16,q[1]+34],[q[0]+22,q[1]+52]],4,6,'#7c4c38','#eaa47c')}
  if(!OM.ep1)put(c,'ep1',c=>epaule(c,102,-250,.34,1.22,false));put(c,'bern1',c=>berniques(c,118,-272,34,22,8,41));
}
/* the anchor on the back is the held anchor at its grip (G0), axis phi = PHI_BACK; the near hand at rest hangs at R0 */
const G0=[100,-312],R0=[127,-68],PHI_BACK=Math.atan2(282,-120);
/* far arm (the harpoon's): same pieces as the maquette, two joints; FS shoulder, FEN elbow, FHN fist, FHR fist when raised for the chain */
const FS=[-70,-250],FEN=[-131,-200],FHN=[-175,-123],FHR=[-150,-218];
const FL1=Math.hypot(FEN[0]-FS[0],FEN[1]-FS[1]),FL2=Math.hypot(FHN[0]-FEN[0],FHN[1]-FEN[1]);
const FA1=Math.atan2(FEN[1]-FS[1],FEN[0]-FS[0]),FA2=Math.atan2(FHN[1]-FEN[1],FHN[0]-FEN[0]);
const angd=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
/* the mechanism at rest (maquette c2-combats, boss2 "Repos": meca / claque, a 4.8 s loop): no continuous motion, the parts turn notch by notch (a notch = .14 s, then a short shiver
   as it locks): head, harpoon arm raised in three notches then dropped (the bust follows), a notch of tension on the anchor, the heart blinks, a little rust falls from the joint.
   Only while the Elder waits (weight rw, eased in and out): the attacks keep their own gestures. Since lot 3b the notches are added to EVERY scene of the fight (weight rm, `st.meca`: not in the entrance or the death), as in the maquette (boss2: meca added to every pose),
   without moving the impact points (the game's, drawn in drawBoss1); only the rust that falls from the joints stays a rest-only detail (weight rw). */
const ei=k=>k*k;
const meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=lerp(v,w,ei(k));break}const r=u-h-.14,d=w-v;v=w+(r<.3?Math.sin(r*42)*d*.14*(1-r/.3):0)}return v};
const claque=(t,list)=>{const u=((t%4.8)+4.8)%4.8;for(const h of list){const d=u-h-.14;if(d>=0&&d<.35)return 1-d/.35}return 0};
const MECA={tr:[[.5,-.05],[1.9,.015],[3.1,.05],[4.3,0]],bras:[[1.2,.035],[1.6,.07],[2.0,.105],[2.9,0]],br:[[1.2,-1.5],[1.6,-3],[2.0,-4.5],[2.9,1.5],[3.5,0]],ancre:[[2.9,.025],[3.8,0]],coeur:[.5,1.9,2.9,3.1,4.3]};
const JOINTS=[[.5,-34,-209],[1.2,-80,-224],[1.6,-80,-224],[2,-80,-224],[2.9,-116,-194],[3.1,-34,-209],[4.3,-34,-209]];
let rw=0,rm=0,rl=null;
/* the feet rest on the deck: y of the far foot and of the near foot (the near one is lower on the screen), and the contact shadow under each (rx, ry, opacity; it fades as the foot lifts). Drawing only: the impact points do not depend on it */
const FEET=[-1,11],FOOT_SH=[{x:-48,rx:58,ry:8,a:.7},{x:50,rx:70,ry:9,a:.75}];
/* pieces of the far arm, drawn apart so that they can fall off the body (cinematic of the death, `OM` = the pieces left out) */
const OM={};
function farUp(c){const seg=(d,l,col)=>{pc(c,d,col||FE_F,l,12)};
    pc(c,'M-44 -266Q-74 -278 -102 -264L-108 -240L-86 -228Q-64 -234 -46 -230Z','#2e1d1f',[['M-44 -266Q-74 -278 -102 -264L-101 -258Q-74 -269 -46 -258Z',RLIT2]],10);
  seg('M-86 -262C-114 -258 -134 -228 -146 -198L-120 -184C-108 -208 -92 -226 -70 -234Z',[['M-86 -262C-114 -258 -134 -228 -146 -198L-137 -193C-124 -220 -106 -242 -84 -252Z',RLIT2]]);
  pc(c,'M-152 -200a21 21 0 1 0 42 0a21 21 0 1 0 -42 0','#39231f',[['M-152 -200Q-146 -224 -120 -218Q-140 -212 -142 -194Z',RLIT]],8);riv(c,[[-131,-200]],5);
}
function farLowA(c){const seg=(d,l,col)=>{pc(c,d,col||FE_F,l,12)};
    seg('M-146 -196C-166 -182 -180 -164 -188 -146L-156 -126C-144 -144 -130 -160 -112 -176Z',[['M-146 -196C-166 -182 -180 -164 -188 -146L-178 -140C-168 -160 -154 -178 -136 -190Z',RLIT]],FE);
  pc(c,'M-196 -154Q-170 -150 -151 -130L-158 -116Q-178 -134 -204 -140Z','#4a2a22',[['M-196 -154Q-170 -150 -151 -130L-153 -125Q-173 -143 -198 -148Z','rgba(255,168,112,.6)']],6);
}
function farLowB(c){
    pc(c,'M-196 -132L-178 -148L-156 -140L-148 -122L-160 -106L-184 -106L-198 -118Z',FE,[['M-196 -132L-178 -148L-166 -144L-188 -120L-198 -118Z',RLIT]],10);
  ['M-198 -122q14 -8 26 2q-2 12 -16 10q-10 -4 -10 -12Z','M-190 -108q14 -7 24 3q-3 11 -15 9q-9 -4 -9 -12Z'].forEach(d=>pc(c,d,'#3a2425',[[d,'rgba(206,112,66,.2)']],4));
}
function brasLointain(c,st){const seg=(d,l,col)=>{pc(c,d,col||FE_F,l,12)};
  const T=[lerp(FHN[0],FHR[0],st.larm),lerp(FHN[1],FHR[1],st.larm)],dx=T[0]-FS[0],dy=T[1]-FS[1];
  const d=Math.max(Math.abs(FL1-FL2)+4,Math.min(FL1+FL2-.4,Math.hypot(dx,dy))),a=Math.atan2(dy,dx);
  const a1=a+Math.acos(clamp((FL1*FL1+d*d-FL2*FL2)/(2*FL1*d),-1,1));
  const E=[FS[0]+Math.cos(a1)*FL1,FS[1]+Math.sin(a1)*FL1],h=[FS[0]+Math.cos(a)*d,FS[1]+Math.sin(a)*d],a2=Math.atan2(h[1]-E[1],h[0]-E[0]);
  c.save();c.translate(FS[0],FS[1]);c.rotate(a1-FA1);c.translate(-FS[0],-FS[1]);
    if(!OM.armUp)put(c,'farUp',farUp);
  c.restore();
  c.save();c.translate(E[0],E[1]);c.rotate(a2-FA2);c.translate(-FEN[0],-FEN[1]);
    if(!OM.armLow)put(c,'farLowA',farLowA);
  if(!st.thrown&&!OM.harp){c.save();c.translate(FHN[0],FHN[1]);c.rotate(st.dth);c.translate(-FHN[0],-FHN[1]);put(c,'harp',harponArt);c.restore()}
    if(!OM.armLow)put(c,'farLowB',farLowB);
  if(!st.thrown&&!OM.harp)put(c,'harpCh',c=>chaine(c,[[-214,-66],[-238,-130],[-150,-96],[-170,-132]],13,5.4,'#6e4636','#e2a07a'));
  c.restore();
  if(!OM.ep0)put(c,'ep0',c=>epaule(c,-106,-250,-.46,.96,true));
  return h}
/* the harpoon in flight: head at the tip, pointing along a; the chain runs from the fist to the ring behind it */
function lancee(c,st,h){const T=st.thrown;if(!T)return;SPR.full=true;const sc=.55,rot=T.a-2.05,co=Math.cos(rot),si=Math.sin(rot);
  const ring=[T.tip.x+(116*co+212*si)*sc,T.tip.y+(116*si-212*co)*sc],n=Math.max(4,Math.round(Math.hypot(ring[0]-h[0],ring[1]-h[1])/9)),sag=st.chainOn?6:10;
  chaine(c,[h,[lerp(h[0],ring[0],.33),lerp(h[1],ring[1],.33)+sag*1.3],[lerp(h[0],ring[0],.66),lerp(h[1],ring[1],.66)+sag*1.3],ring],n,5.4,'#4a2c24','#a06a50');   // the chain in the colours of the hold (as the bell chains)
  c.save();c.translate(T.tip.x,T.tip.y);c.rotate(rot);c.scale(sc,sc);c.translate(248,6);harponArt(c);c.restore()}
/* lambeau de cape d'un Veilleur, pendu à l'épaule (v : balancement du bas) ; pièce à part pour tomber avec l'épaule (mort, `OM.cape`) */
function cape(c,v){c.save();c.translate(-24,24);
  pc(c,`M-100 -262C-118 -232 -112 -196 ${-122+v} -150L${-110+v} -164L${-106+v} -138L-98 -166L${-88+v} -146L-90 -182C-86 -210 -84 -236 -76 -258Z`,lg(c,0,-262,0,-140,[[0,'#2c3668'],[1,'#151a3c']]),[['M-100 -262C-118 -232 -112 -196 -120 -154L-111 -166C-106 -204 -104 -232 -90 -258Z','rgba(130,148,220,.35)']],7);c.restore()}
function corps(c,st){const br=st.bb,L=st.legs||[{dx:0,dy:0},{dx:0,dy:0}];
  if(st.dos){c.save();c.translate(0,br);c.translate(60,-240);c.rotate(st.ancre||0);c.translate(-60,240);ancreTenue(c,G0,{phi:PHI_BACK,s:1});c.restore()}
  c.save();c.translate(-48+L[0].dx,FEET[0]-L[0].dy);put(c,'jF',c=>jambe(c,0,0,.98,true));c.restore();
  c.save();c.translate(0,br);c.translate(FS[0],FS[1]);c.rotate(st.bras||0);c.translate(-FS[0],-FS[1]);let h=brasLointain(c,st);c.restore();{const rb=st.bras||0,co=Math.cos(rb),si=Math.sin(rb),dx=h[0]-FS[0],dy=h[1]-FS[1];h=[FS[0]+dx*co-dy*si,FS[1]+dx*si+dy*co]}   // the hand follows the notch of the arm (the chain starts in it)
  c.save();c.translate(50+L[1].dx,FEET[1]-L[1].dy);put(c,'jN',c=>jambe(c,0,0,1.12,false));c.restore();
  c.save();c.translate(0,br);
  put(c,'tronc',c=>{
    etage(c,0,-116,108,60,'#5c3426',3);
  etage(c,-2,-164,99,62,'#623727',8);
  etage(c,-5,-214,90,60,'#6a3b29',13);
  berniques(c,56,-136,50,26,9,5);berniques(c,-72,-182,22,20,5,9);
  /* le cœur : tôle éventrée, barreaux tordus */
  const trou='M-48 -228L-34 -219L-22 -234L-8 -222L8 -232L14 -214L30 -204L20 -188L28 -170L10 -164L2 -146L-14 -160L-30 -150L-36 -172L-52 -180L-40 -196Z';
  tr(c,trou,'#12090c',11);
  const g=c.createRadialGradient(-12,-192,2,-12,-192,48);g.addColorStop(0,'#f2ffff');g.addColorStop(.32,'#6ff0ff');g.addColorStop(.7,'#0f7ca4');g.addColorStop(1,'#04222e');c.fillStyle=g;c.fill(P(trou));
  c.save();c.clip(P(trou));tr(c,'M-12 -192Q-34 -184 -40 -158M-12 -192Q4 -176 6 -150M-12 -192Q20 -202 28 -222M-12 -192Q-30 -214 -30 -234','rgba(214,252,255,.55)',1.6);
    ['M-34 -240Q-42 -194 -30 -146','M-13 -242Q-19 -196 -11 -142','M9 -240Q2 -198 11 -146'].forEach(d=>{tr(c,d,'#0d0709',7);c.save();c.translate(-2,0);tr(c,d,'rgba(120,240,255,.6)',1.1);c.restore()});c.restore();
  tr(c,trou,'rgba(255,184,132,.6)',1.5);riv(c,[[-54,-214],[28,-222],[38,-180],[-52,-158]],3);
  /* les jointures laissent passer la lueur */
  c.save();c.shadowColor=HT;c.shadowBlur=8*K;tr(c,'M-36 -172L-50 -160L-48 -150L-62 -138M20 -188L36 -184L42 -170L58 -166M-8 -222L-12 -238L-2 -248L-6 -262','#8ff4ff',2);c.restore();
  /* la bandoulière de l'ancre */
  chaine(c,[[76,-266],[48,-196],[-20,-142],[-84,-126]],15,8,'#7c4c38','#eaa47c');
  /* les restes d'un Veilleur : la cage de lanterne éteinte à la ceinture */
  chaine(c,[[44,-128],[46,-118],[47,-110],[48,-102]],3,4.5,'#6e4636','#e2a07a');});
  c.save();c.translate(48,-100);c.rotate(Math.sin(st.rt*1.3)*.1);
  put(c,'lant',c=>{c.fillStyle='#0a0709';c.fill(P('M-10 6L10 6L8 30L-8 30Z'));tr(c,'M-10 6L-8 30M0 6V30M10 6L8 30M-10 6H10M-8 30H8','#8a6440',2);pc(c,'M-13 7Q-6 4 -4 -3L4 -3Q6 4 13 7Z','#6a4a32',[['M-13 7Q-6 4 -4 -3L0 -3L-3 7Z','rgba(255,220,150,.35)']],4)});c.restore();
  /* la tête : la cloche du Phare, penchée en avant, lourde */
  c.save();c.translate(-34,-254);c.rotate(st.hr);   /* -.3 : la pente de repos, cuite dans les pièces de la tête (net au repos) */
  put(c,'teteA',c=>{c.rotate(-.3);c.scale(1.06,1.06);
  tr(c,'M-13 -76a13 13 0 0 1 26 0','#120a0c',13);tr(c,'M-13 -76a13 13 0 0 1 26 0','#4a2c24',7);
  pc(c,'M-54 2Q0 -24 54 2Q0 26 -54 2Z','#08040a',[],12);
  c.save();c.globalCompositeOperation='source-atop';(LIS2.on?LIS2.glowIn:glow)(c,-8,6,42,'255,196,120',.75);c.restore();
  const lev='M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q28 -80 38 -52C46 -28 46 -6 60 5L48 4L42 19L32 3L20 6L12 -4L0 4L-10 -5L-18 8L-26 1L-34 22L-44 4Z';
  pc(c,lev,lg(c,-52,-70,42,10,[[0,'#7a442e'],[.5,'#38211f'],[1,'#180e14']]),[['M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q-20 -68 -26 -44C-30 -24 -30 -10 -34 -2Z',RLIT],['M16 -78Q32 -72 38 -52C46 -28 46 -6 60 5L24 -4C30 -32 26 -58 16 -78Z',ARM_]],16);
  tr(c,'M-47 -13Q0 -34 47 -13','rgba(8,3,6,.9)',3.6);tr(c,'M-47 -16Q0 -37 47 -16','rgba(255,174,122,.45)',1.3);tr(c,'M-37 -52Q0 -68 37 -52','rgba(8,3,6,.8)',2.8);
  c.save();c.translate(0,-3);tr(c,'M-31 -28l3 -9 3 9M-19 -30v-9l6 5M-7 -31l5 -9v9l-5 -9M6 -31v-9h6l-3 5M18 -29l3 -9 4 5 -4 5z','rgba(10,4,6,.9)',1.8);c.restore();
  tr(c,'M12 -78L18 -66L12 -56L22 -42','#12090c',2.4);});
  /* sous la lèvre : la lampe, et le battant à pointes */
  c.save();c.globalAlpha*=st.lit;put(c,'lampe',c=>{c.rotate(-.3);c.scale(1.06,1.06);c.shadowColor='#ffc873';c.shadowBlur=12*K;c.fillStyle='#ffd89c';c.fill(P('M-40 2Q-12 -15 22 -1Q-10 5 -40 2Z'))});c.restore();
  put(c,'teteB',c=>{c.rotate(-.3);c.scale(1.06,1.06);
  tr(c,'M-6 2L-4 20','#12090c',6);pc(c,'M-4 10L1 16L11 18L4 23L6 31L-2 26L-9 33L-9 24L-17 21L-9 17Z','#1c1014',[['M-4 10L-9 17L-17 21L-5 21Z',RLIT]],5);
  berniques(c,32,-14,26,22,6,23);coul(c,[[-22,-66,40,5],[2,-56,34,3,VG],[26,-48,34,4]]);});
  c.restore();
  if(!OM.cape)cape(c,Math.sin(st.rt*1.3)*4);   // lambeau de cape : pendu à l'épaule gauche, il tombe avec elle
  lancee(c,st,h);
  if(!st.tient)brasProche(c,st.T);
  c.restore()}
let B1,B2,R1,T1,T2,TT;const CROWN={ok:false,x:0,y:0};
const mk=()=>{const e=document.createElement('canvas');e.width=Math.round(RW*K);e.height=Math.round(RH*K);return e};
const tex=(n,col,seed,ang,len,w)=>{const e=mk(),x=e.getContext('2d');x.setTransform(K,0,0,K,-RX0*K,-RY0*K);const r=rnd(seed);x.strokeStyle=col;x.lineCap='round';
  for(let i=0;i<n;i++){const px=RX0+r()*RW,py=RY0+r()*RH,a=ang+(r()-.5)*.7,l=len*(.5+r());x.lineWidth=w*(.5+r());x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(a)*l,py+Math.sin(a)*l);x.stroke()}return e};
/* mémoire (LB.mem) : les calques de l'Ancien ne servent qu'à la phase II (et au menu ouvert pendant elle) ; libérés ailleurs, init() les refait au prochain dessin */
LB.mem.set('ancien',{uses:['p2','menu'],free:()=>{for(const e of [B1,B2,R1,T1,T2,TT])LB.mem.zero(e);B1=B2=R1=T1=T2=TT=null;for(const s of SPR.m.values())for(const q of [s.g,s.a,s.sh])if(q)LB.mem.zero(q.e);SPR.m.clear()}});
function init(){LB.mem.use('ancien');if(B1)return;B1=mk();B2=mk();R1=mk();T1=tex(1150,'rgba(224,132,80,.10)',201,1.5,14,3);T2=tex(900,'rgba(2,6,10,.20)',207,1.6,16,3.4);TT=mk();{const x=TT.getContext('2d');x.drawImage(T1,0,0);x.drawImage(T2,0,0)}}
function layer(e,fn){if(SPR.on)return layerS(e,fn);const x=e.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,e.width,e.height);
  x.setTransform(K,0,0,K,-RX0*K,-RY0*K);x.save();fn(x);x.restore();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.drawImage(T1,0,0);x.drawImage(T2,0,0);x.globalCompositeOperation='source-over'}
function rim(src,dx,dy,col){const x=R1.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,R1.width,R1.height);x.drawImage(src,0,0);
  x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,R1.width,R1.height);x.globalCompositeOperation='destination-out';x.drawImage(src,dx*K,dy*K);x.globalCompositeOperation='source-over'}
function blit(e,ga){if(SPR.on)return blitS(e);if(e===B1)LIS2.B1=e;ctx.drawImage(e,RX0,RY0,RW,RH);const R=[[-1.7,1.3,'#a6e3cc',.92],[1.4,.5,'#ffd890',.32]];
  for(const [dx,dy,col,a] of R){rim(e,dx,dy,col);ctx.globalAlpha=ga*a;ctx.drawImage(R1,RX0,RY0,RW,RH)}ctx.globalAlpha=ga}
/* pré-rendu : le calque ne travaille que dans le rectangle des pièces posées (SPR.bb, + marge pour chaînes et cape vivantes) ; les deux textures
   de rouille en une (même résultat en source-atop) ; les liserés peints dans le calque (R1 = silhouette décalée, puis source-out : la couleur
   hors de l'ombre décalée, posée en source-atop), puis le calque posé une seule fois */
function layerS(e,fn){const x=e.getContext('2d'),W=e.width,H=e.height,o=e._r;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;
  if(o)x.clearRect(o[0],o[1],o[2],o[3]);else x.clearRect(0,0,W,H);
  SPR.bb=[1e9,1e9,-1e9,-1e9];SPR.full=false;x.setTransform(K,0,0,K,-RX0*K,-RY0*K);x.save();fn(x);x.restore();x.setTransform(1,0,0,1,0,0);
  const b=SPR.bb;SPR.bb=null;let r;
  if(SPR.full||b[2]<b[0])r=[0,0,W,H];else{const p=48*K,x0=Math.max(0,Math.floor(b[0]-p)),y0=Math.max(0,Math.floor(b[1]-p)),x1=Math.min(W,Math.ceil(b[2]+p)),y1=Math.min(H,Math.ceil(b[3]+p));r=[x0,y0,Math.max(1,x1-x0),Math.max(1,y1-y0)]}
  e._r=r;x.globalCompositeOperation='source-atop';x.drawImage(TT,r[0],r[1],r[2],r[3],r[0],r[1],r[2],r[3]);x.globalCompositeOperation='source-over'}
function blitS(e){const r=e._r||[0,0,e.width,e.height],xb=e.getContext('2d'),xr=R1.getContext('2d');xr.setTransform(1,0,0,1,0,0);xr.globalAlpha=1;
  for(const[dx,dy,col,a]of RIMS){xr.globalCompositeOperation='copy';xr.drawImage(e,r[0],r[1],r[2],r[3],r[0]+dx*K,r[1]+dy*K,r[2],r[3]);
    xr.globalCompositeOperation='source-out';xr.fillStyle=col;xr.fillRect(r[0],r[1],r[2],r[3]);xr.globalCompositeOperation='source-over';
    xb.globalCompositeOperation='source-atop';xb.globalAlpha=a;xb.drawImage(R1,r[0],r[1],r[2],r[3],r[0],r[1],r[2],r[3]);xb.globalAlpha=1;xb.globalCompositeOperation='source-over'}
  ctx.drawImage(e,r[0],r[1],r[2],r[3],RX0+r[0]/K,RY0+r[1]/K,r[2]/K,r[3]/K)}
/* l'ombre portée du bras qui tient l'ancre (avant : ombre floue de 9 calculée à chaque image sur tout le calque) : la silhouette floue de chaque pièce,
   cuite une fois (shadowOf), posée dans R1 à la place de la pièce, puis R1 posé décalé de (5,5) à .65 ; flou fixe (l'ancien suivait LB.quality.level) */
function shadowOf(s){if(s.sh!==undefined)return s.sh;const g=s.g;if(!g)return s.sh=null;const b=9*K,p=Math.ceil(b*1.6),e=document.createElement('canvas');e.width=g.e.width+2*p;e.height=g.e.height+2*p;
  const x=e.getContext('2d');x.shadowColor='rgb(2,4,10)';x.shadowBlur=b;x.shadowOffsetX=e.width;x.drawImage(g.e,p-e.width,p);return s.sh={e,x:g.x-p/K,y:g.y-p/K,w:e.width/K,h:e.height/K}}
function dropSh(e,ga){const L=SPR.sh,r=e._r;SPR.sh=null;if(!L||!r||!(LB.quality.level>0))return;   /* comme l'ombre d'avant sur ctx : coupée par la qualité adaptative (LB.quality) */const x=R1.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(r[0],r[1],r[2],r[3]);
  for(const[m,s]of L){const q=shadowOf(s);if(!q)continue;x.setTransform(m);x.drawImage(q.e,q.x,q.y,q.w,q.h)}x.setTransform(1,0,0,1,0,0);
  ctx.save();ctx.globalAlpha=ga*.65;ctx.drawImage(R1,r[0],r[1],r[2],r[3],RX0+r[0]/K+5,RY0+r[1]/K+5,r[2]/K,r[3]/K);ctx.restore()}
const RIMS=[[-1.7,1.3,'#a6e3cc',.92],[1.4,.5,'#ffd890',.32]];
const ombre=(c,x,y,rx,ry,b,rgb,a)=>{c.save();c.translate(x,y);c.scale(rx+b,ry+b);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.55,`rgba(${rgb},${a*.75})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()};
function draw(st){init();for(const k in OM)delete OM[k];if(st.omit)Object.assign(OM,st.omit);   // st.omit: pieces fallen off the body (death, 86-cine-ancien.js)
  {const dt=rl==null?0:clamp(st.rt-rl,0,.1);rl=st.rt;rw+=((st.idle?1:0)-rw)*Math.min(1,dt*8);rm+=((st.meca?1:0)-rm)*Math.min(1,dt*8);const w=rm*(1+DYN.k()*DYN_T.ancien.meca);
   st.hr+=meca(st.rt,MECA.tr)*w;st.bb+=meca(st.rt,MECA.br)*w;st.bras=(st.bras||0)+meca(st.rt,MECA.bras)*w;st.ancre=meca(st.rt,MECA.ancre)*w;st.coeur=Math.max(.35*claque(st.rt,MECA.coeur)*w,st.flare||0);st.w=rw}
const m=ctx.getTransform?ctx.getTransform():null,sc=m?Math.hypot(m.a,m.b):1,ga=ctx.globalAlpha;
  /* the near hand: on the back it hangs (and goes to the anchor when the arm rises); with the anchor in hand it holds it, at the game's hand (the impacts are the game's) */
  const bhx=80+Math.cos(ARM_BACK)*82,bhy=-202+Math.sin(ARM_BACK)*82;let T;
  if(st.fistH){T={h:st.fistH};st.dos=!st.noAnchor}   // « Lame de fond »: the near fist is brought to the given point (the anchor stays on his back)
  else if(st.onBack){const e=clamp((ARM_REST-st.armA)/(ARM_REST-ARM_BACK),0,1),e2=e*e*(3-2*e);T={h:[lerp(R0[0],G0[0],e2),lerp(R0[1],G0[1],e2)]};st.dos=!st.noAnchor}
  else{let u=1-clamp(Math.abs(angd(st.clap,BACK_DIR))/.9,0,1);u=u*u*(3-2*u);T={h:[st.rh.x+(G0[0]-bhx)*u,st.rh.y+(G0[1]-bhy)*u]};st.dos=false;
    if(!st.noAnchor){T.phi=st.clap-(BACK_DIR-PHI_BACK)*u;T.s=1;T.devant=true}}
  st.T=T;st.tient=!!T.devant;
  CROWN.ok=!!(T.devant&&T.phi!=null&&!st.noAnchor);if(CROWN.ok){CROWN.x=T.h[0]+Math.cos(T.phi)*306*T.s;CROWN.y=T.h[1]+Math.sin(T.phi)*306*T.s+st.bb}   // the head of the anchor in his frame (maquette `couronne`)
  ctx.save();ctx.translate(0,GY);
  ombre(ctx,0,-175,150,185,22,'2,14,20',.38);ombre(ctx,-6,5,200,9,5,'1,5,9',.8);
  {const L=st.legs||[{dx:0,dy:0},{dx:0,dy:0}];FOOT_SH.forEach((f,i)=>ombre(ctx,f.x+L[i].dx,FEET[i]+9,f.rx,f.ry,3,'1,4,8',f.a*(1-clamp(L[i].dy/18,0,1))))}   // contact shadows under the feet
  layer(B1,x=>corps(x,st));blit(B1,ga);
  /* the light of the heart (fixed turquoise: a copy of the Watcher's Lumen, it does not pulse) and of the lamp, the sea water that drips off the rims */
  glow(ctx,-12,-192+st.bb,150,'70,215,255',.34);glow(ctx,-12,-192+st.bb,46,'170,245,255',.42);glow(ctx,-30,-252+st.bb,52,'255,196,120',.35);
  if(st.coeur>0)glow(ctx,-12,-192+st.bb,40+120*st.coeur,'150,240,255',st.coeur*.7);
  if(st.w>.01){const uu=st.rt%4.8;for(const[h,x,y]of JOINTS){const k=clamp((uu-h-.14)/.7,0,1);if(k>0&&k<1)for(let i=0;i<16;i++){ctx.fillStyle=`rgba(196,112,70,${(1-k)*st.w})`;ctx.beginPath();ctx.arc(x+((i*47)%180-90),y+k*k*(120+(i*31)%140),1.5+(i%3),0,TAU);ctx.fill()}}}
  {const r=rnd(51);for(let i=0;i<12;i++){const x=-90+r()*180,k=(st.rt*.42+r())%1,y=-110+k*104;ctx.fillStyle=`rgba(190,250,240,${.55*(1-k)})`;ctx.beginPath();ctx.ellipse(x,y,1.2,2+k*4,0,0,TAU);ctx.fill()}}
  if(st.tient&&SPR.on){SPR.sh=[];layer(B2,x=>{x.translate(0,st.bb);brasProche(x,st.T)});dropSh(B2,ga);blit(B2,ga)}
  else if(st.tient){layer(B2,x=>{x.translate(0,st.bb);brasProche(x,st.T)});ctx.save();ctx.shadowColor='rgba(2,4,10,.65)';ctx.shadowBlur=9*sc;ctx.shadowOffsetX=5*sc;ctx.shadowOffsetY=5*sc;blit(B2,ga);ctx.restore()}
  ctx.restore()}
/* the pieces that fall off in the cinematic of the death (and the anchor of the entry) drawn on their own, in world coordinates: same art, same layers, same rims as the body.
   `A` = centre of the piece in its art frame; `BODY` = where its art frame sits on the body (so that it leaves from its place); place(id, centre x, y, angle, scale, squash) */
const PCS={cape:{a:c=>cape(c,0),A:[-130,-176]},ep0:{a:c=>epaule(c,0,0,0,1,true),A:[0,-25]},ep1:{a:c=>epaule(c,0,0,0,1,false),A:[0,-25]},
  harp:{a:c=>{harponArt(c);chaine(c,[[-214,-66],[-238,-130],[-150,-96],[-170,-132]],13,5.4,'#6e4636','#e2a07a')},A:[-190,-110]},
  armUp:{a:farUp,A:[-100,-228]},armLow:{a:c=>{farLowA(c);farLowB(c)},A:[-165,-140]},fist:{a:nearFist,A:[127,-70]},anchor:{a:ancre,A:[20,-190]}};
const BODY={cape:[0,0,0,1],ep0:[-106,-250,-.46,.96],ep1:[102,-250,.34,1.22],harp:[0,0,0,1],armUp:[0,0,0,1],armLow:[0,0,0,1],fist:[0,0,0,1],anchor:[0,0,0,1]};
function place(id,x,y,r,s,q){init();const P=PCS[id];layer(B2,c=>{c.translate(x-700,y-GY);c.scale(1,q==null?1:q);c.rotate(r);c.scale(s,s);c.translate(-P.A[0],-P.A[1]);P.a(c)});
  ctx.save();ctx.translate(700,GY);blit(B2,1);ctx.restore()}
function bodyPose(id){const[x,y,r,s]=BODY[id],A=PCS[id].A,co=Math.cos(r),si=Math.sin(r);return{x:x+s*(A[0]*co-A[1]*si),y:y+s*(A[0]*si+A[1]*co),r,s}}
/* the anchor held by its grip (100,-312) at (x,y), shaft along a (a = BACK_DIR: as on the back) */
function held(x,y,a){init();layer(B2,c=>{c.translate(x-700,y-GY);c.rotate(a-BACK_DIR);c.translate(-100,312);ancre(c)});ctx.save();ctx.translate(700,GY);blit(B2,1);ctx.restore()}
return{draw,CROWN,place,bodyPose,held,SPR}})();

/* piecewise keys with an eased step (the maquette's `key`): [[t,v],...] */
function keyK(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,v]=K[i-1],[b,w]=K[i];return lerp(v,w,eio((t-a)/(b-a)))}return K[K.length-1][1]}
function drawBoss1(){
  const A=anim1();const X=700+A.lunge;
  if(!S.cine){S.walkLegs=A.stomp?[{dx:0,dy:0},{dx:-6,dy:A.stomp}]:null;S.bodyBob=A.stomp?-A.stomp*.12:0}
  ctx.save();
  if(S.mode==='ko'&&S.phase===1){const ko=clamp((gt-S.koT)/1.8,0,1);ctx.translate(X+70,GY);ctx.rotate(eio(ko)*.5);ctx.translate(-(X+70),-GY);ctx.globalAlpha=1-clamp((gt-S.koT-1.6)/.9,0,1)}
  if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(2.4)';
  const sh=A.toll*(Math.random()-.5)*8,br=Math.sin(rt*1.1)*2.5;   // br only places the impact points (S.kingHead...): the drawing does not breathe
  ctx.translate(X+sh,0);
  const ty=GY-224+br;                 // top of the upper torso bell
  const rS={x:80,y:ty+22},lS={x:-80,y:ty+22};  // shoulders (game geometry: the impact points hang on it)
  const backHand={x:rS.x+Math.cos(ARM_BACK)*82,y:rS.y+Math.sin(ARM_BACK)*82};
  const rh={x:rS.x+Math.cos(A.armA)*82,y:rS.y+Math.sin(A.armA)*82};
  // the anchor's crown (counter / impact point), unchanged: at 300 from the hand along the axis
  if(!S.noAnchor){const hd=A.onBack?backHand:rh,d=A.onBack?BACK_DIR:A.clap;S.clapTip={x:hd.x+Math.cos(d)*300+X,y:hd.y+Math.sin(d)*300}}
  // left arm: the harpoon (thrown on its chain, then hauled back)
  let lh;
  if(A.larm){lh={x:lerp(-96,-150,A.larm),y:lerp(GY-118,ty+6,A.larm)}}else lh={x:-98+Math.sin(rt*1.3)*2,y:GY-118};
  let tip,thrown=false,dth=0;
  if(A.harp){tip={x:A.harp.x,y:A.harp.y};thrown=true}
  else if(A.chain){const h0={x:lh.x-60,y:lh.y+40},tg={x:HX+44-X,y:HY+10};tip={x:lerp(h0.x,tg.x,A.chain.k),y:lerp(h0.y,tg.y,A.chain.k)};thrown=A.chain.k>.05}
  else if(A.coil){const a=gt*9;tip={x:lh.x-20+Math.cos(a)*62,y:lh.y-20+Math.sin(a)*44};dth=Math.atan2(tip.y-lh.y,tip.x-lh.x)-Math.atan2(40,-60)}
  else tip={x:lh.x-60,y:lh.y+40+Math.sin(rt*1.3)*3};
  const ha=Math.atan2(tip.y-lh.y,tip.x-lh.x);
  S.harpTip=thrown?{x:tip.x+X,y:tip.y}:null;S.harpHand={x:lh.x+X,y:lh.y};   // (the counter's lightning climbs the chain)
  // what the Elder is made of: the whole body, one drawing (maquette A15, see AN15)
  const lit=clamp(.6+.3*Math.sin(rt*2.4)+A.toll*.6,0,1);
  const idle=A.onBack&&!A.larm&&!A.toll&&!A.lunge&&!A.stomp&&!A.chain&&!A.harp&&!A.coil&&!S.noAnchor&&!S.cine&&S.mode!=='ko'&&!A.lame&&Math.abs(A.armA-ARM_REST)<.08;
  // the riposte lands on him (maquette boss2, `riposte`): he rocks back (lean), the head rings hollow (hr), the bust jolts (bb), the heart flares; keys in seconds after the hit
  const hT=S.kingHitT==null?-1:gt-S.kingHitT,rk=hT>=0?keyK(hT,[[0,0],[.1,1],[.5,.55],[1.2,0]]):0,rf=hT>=0?keyK(hT,[[-.1,0],[0,1],[.8,0]]):0;
  S.kingHeart={x:X+sh-12,y:GY-192};S.kingTop={x:X+sh-36,y:GY-252};   // where the Watcher's light strikes: the heart (cage) and the head bell
  const LM=A.lame;ctx.save();if(rk||LM){ctx.translate(0,GY);ctx.rotate(.055*rk+(LM?LM.lean:0));ctx.translate(0,-GY)}
  const hale=!!S.pat&&S.threats.some(t=>t.k==='hpOut'&&gt>=t.ti+DYN_T.creux.hale&&gt<=t.ret),dz=idle||hale;if(dz&&S.pat&&S.mode==='play')S.dynCreux=gt;
  AN15.draw({rt,idle,lit,meca:!S.cine&&S.mode!=='ko',flare:Math.max(LM?Math.max(rf,LM.coeur):rf,dz?DYN.ancien().coeur:0),bb:(S.bodyBob||0)-6*rk+(LM?LM.br:0)+(dz?DYN.ancien().bb:0),legs:S.walkLegs,hr:A.toll*Math.sin(gt*60)*.09+.28*rk+(LM?LM.tr:0)+(dz?DYN.ancien().hr:0),fistH:LM?LM.h:null,
    onBack:A.onBack,noAnchor:!!S.noAnchor,omit:S.omit,bras:S.cineBras,armA:A.armA,clap:A.clap,rh:{x:rh.x,y:rh.y-GY-br},
    larm:A.larm||0,dth,chainOn:!!A.chain,thrown:thrown?{tip:{x:tip.x,y:tip.y-GY},a:ha}:null});
  if(AN15.CROWN.ok)S.clapTip={x:AN15.CROWN.x+X+sh,y:GY+AN15.CROWN.y};   // where the anchor really strikes (trail, warm rim)
  ctx.restore();
  if(A.chain&&A.chain.k>.9)glow(tip.x,tip.y,30,A.chain.ok?'rgba(127,214,255,.9)':'rgba(230,200,150,.9)',.8);
  // the head bell: where the counter hits it
  S.kingHead={x:X+sh-6,y:ty+20};
  if(A.toll>0){ctx.strokeStyle=`rgba(240,226,184,${A.toll*.7})`;ctx.lineWidth=2.5;for(let i=0;i<3;i++){const r=40+((gt*120+i*30)%90);ctx.beginPath();ctx.arc(-6,ty-10,r,Math.PI*.15,Math.PI*.85,true);ctx.stroke()}}
  ctx.restore();
  if(S.mode==='ko'&&S.phase===1&&!S.koBurst){S.koBurst=true;for(let i=0;i<5;i++)burst(700+(Math.random()-.5)*160,GY-120-Math.random()*120,14,i%2?'#cfeee6':'#c9925e',6,1.4,.35)}
}

/* the King's harpoon: tip at (x,y), pointing along a; returns the ring at the back of the shaft (for the chain) */
function harpoon(x,y,a,len){const c=Math.cos(a),s=Math.sin(a),px=-s,py=c,at=(d,p)=>[x-c*d+px*p,y-s*d+py*p];
  ctx.lineCap='round';ctx.strokeStyle='#140a05';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(...at(len,0));ctx.lineTo(...at(22,0));ctx.stroke();
  ctx.strokeStyle='#6a3a1c';ctx.lineWidth=4.5;ctx.stroke();ctx.strokeStyle='rgba(220,160,110,.25)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(...at(len,-1.5));ctx.lineTo(...at(24,-1.5));ctx.stroke();
  ctx.fillStyle='#2a1810';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...at(28,11));ctx.lineTo(...at(21,3.5));ctx.lineTo(...at(36,3.5));ctx.lineTo(...at(36,-3.5));ctx.lineTo(...at(21,-3.5));ctx.lineTo(...at(28,-11));ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(225,200,170,.45)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(...at(28,-11));ctx.lineTo(x,y);ctx.lineTo(...at(28,11));ctx.stroke();
  const r=at(len+6,0);ctx.strokeStyle='#2a1810';ctx.lineWidth=3;ctx.beginPath();ctx.arc(r[0],r[1],5,0,Math.PI*2);ctx.stroke();return r}
function drawToll(){   // the glas (maquette `Glas funèbre`): rings leave the head bell, vertical amber ellipses that grow along the flight to the Watcher
  const Hd=S.kingTop||{x:664,y:GY-252},Ip={x:HX+54,y:GY-88};
  for(const th of S.threats){if(th.k!=='toll'||gt<th.tw)continue;
    const hq=clamp((gt-th.tw)/.5,0,1);
    if(hq<1){ctx.strokeStyle=`rgba(255,214,150,${1-hq})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(Hd.x,Hd.y,40+90*hq,36+80*hq,0,0,Math.PI*2);ctx.stroke()}
    const p=(gt-th.tw)/(th.ti-th.tw);if(th.res==='ok'&&gt>th.okT+.3)continue;
    const k=Math.min(p,1),x=lerp(Hd.x,Ip.x,k),y=lerp(Hd.y,Ip.y,k),a=th.res==='ok'?1-(gt-th.okT)/.3:th.res==='hit'?Math.max(0,1-(gt-th.okT)/.3):1;
    ctx.save();ctx.globalAlpha=clamp(a,0,1);
    for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(255,214,150,${.9-i*.27})`;ctx.lineWidth=3.5-i;ctx.beginPath();ctx.ellipse(x+i*14,y-i*5,10+16*k-i*3,20+34*k-i*6,0,0,Math.PI*2);ctx.stroke()}
    ctx.restore()}
}

/* ---------- « Lame de fond » (grand spell of the Elder, rage 1): the drawing of maquette c2-grands-sorts-fx (SC.p2), carried as it is on the game's scenery and characters ----------
   Times = the maquette's, in seconds from the start of the spell (the table LAME, 38-spells.js, places the blocks on them; /f when the rhythm is scaled).
   World coordinates: the maquette's, moved to the game's Watcher (x -32, y +6, as the board of the hold) for what lies on his side, to the game's Elder (boss at 700, fist 22 px shorter) for what lies on the hull side.
   Differences with the maquette: see docs/decisions/2026-11-30-c2-grands-sorts.md. */
const lameT0=L=>L.o.t0-LAME.t0[0]*L.f;
const lameLive=()=>{if(!S.lames)return null;for(const L of S.lames){if(!S.threats.includes(L.th[L.th.length-1]))continue;const t=(gt-lameT0(L))/L.f;if(t>=0&&t<=LAME.len+L.dt)return L}return null};
const lameKey=(t,K_)=>{if(t<=K_[0][0])return K_[0][1];for(let i=1;i<K_.length;i++)if(t<=K_[i][0]){const[a,x]=K_[i-1],[b,y]=K_[i],u=(t-a)/(b-a);return x+(y-x)*(u*u*(3-2*u))}return K_[K_.length-1][1]};
/* the fist: he brings it back in front of him, then strikes the hull behind him. [start, impact, drive] (hand x: the maquette's 262 / 258 become 240 / 236) */
function lamePose(t,dt){for(const[a,h,f]of[[.7,2.0,1],[3.5+dt,5.2+dt,1.5]]){const d=h-a;if(t<a||t>h+.9)continue;
  return{h:[lameKey(t,[[a,127],[a+d*.55,8],[h-.14,-2],[h,240],[h+.45,236],[h+.9,127]]),lameKey(t,[[a,-68],[a+d*.55,-190],[h-.14,-196],[h,-205],[h+.45,-196],[h+.9,-68]])],
    lean:lameKey(t,[[a,0],[a+d*.55,-.07*f],[h-.14,-.085*f],[h,.085*f],[h+.45,.065],[h+.9,0]]),br:lameKey(t,[[a,0],[h-.14,10*f],[h,2],[h+.9,0]]),
    coeur:lameKey(t,[[a,0],[h-.14,.8],[h+.3,.7],[h+.9,0]]),tr:lameKey(t,[[a,0],[h-.14,-.1],[h,.08],[h+.9,0]])}}return null}
const LAMEFX=(()=>{
const G_=424,TAU=Math.PI*2,sm_=(t,a,d)=>clamp((t-a)/d,0,1),eo_=k=>1-(1-k)*(1-k),ei_=k=>k*k;
const R_=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const X_=[940,214],XB=28;   // impact on the hull, shift of the hull side
function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${clamp(a,0,1)})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function ln(c,p,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke()}
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function sparks(c,x,y,k,n,d,col,seed){if(k<=0||k>=1)return;for(let i=0;i<n;i++){const a=((i*2.399+seed)%TAU),r=d*eo_(k)*(.45+((i*7+seed)%10)/18);ln(c,[[x+Math.cos(a)*r,y+Math.sin(a)*r*.8+k*k*24],[x+Math.cos(a)*(r+9*(1-k)),y+Math.sin(a)*(r+9*(1-k))*.8+k*k*24]],col,2.4*(1-k)+.4)}}
const voile=(c,a)=>{if(a>0){c.fillStyle=`rgba(1,6,14,${a})`;c.fillRect(-40,-40,W+80,H+80)}};
const flash=(c,rgb,a)=>{if(a>0){c.fillStyle=`rgba(${rgb},${Math.min(a,.7)})`;c.fillRect(-40,-40,W+80,H+80)}};
function pluie(c,t,a){if(a<=0)return;c.strokeStyle=`rgba(180,240,230,${.42*a})`;c.lineWidth=1.4;c.beginPath();for(let i=0;i<240;i++){const u=(t*(1.5+R_(i,1))+R_(i,2))%1,x=R_(i,3)*1400-u*320,y=u*600-40;c.moveTo(x,y);c.lineTo(x-14,y+26)}c.stroke()}
/* the sea blade (maquette `lame`): back swell, foam lip, shaded hollow */
/* palettes of the living wave: sea (the hold, the reefs), violet glass (the Voice's wail), amber (the Watcher's counters, drawn in light) */
const PAL={
  sea:{back:[[0,'rgba(70,150,140,.65)'],[1,'rgba(4,30,42,.35)']],body:[[0,'rgba(196,250,230,.97)'],[.22,'rgba(86,180,164,.96)'],[.55,'rgba(26,102,108,.96)'],[.85,'rgba(8,52,66,.96)'],[1,'rgba(4,28,40,.5)']],hollow:'rgba(3,34,46,.55)',vein:'204,255,234',foam:['rgba(236,255,247,.95)','rgba(180,240,220,.8)'],lip:'rgba(226,255,244,.9)',spray:'232,255,246',boil:'220,252,240'},
  violet:{back:[[0,'rgba(120,100,220,.62)'],[1,'rgba(20,10,60,.35)']],body:[[0,'rgba(226,218,255,.97)'],[.22,'rgba(150,132,240,.96)'],[.55,'rgba(84,66,190,.96)'],[.85,'rgba(34,22,100,.96)'],[1,'rgba(18,10,60,.5)']],hollow:'rgba(16,8,52,.55)',vein:'226,214,255',foam:['rgba(246,242,255,.95)','rgba(206,192,255,.8)'],lip:'rgba(243,239,255,.9)',spray:'240,234,255',boil:'226,216,255'},
  amber:{back:[[0,'rgba(255,200,110,.6)'],[1,'rgba(120,60,20,.3)']],body:[[0,'rgba(255,248,214,.97)'],[.22,'rgba(255,216,126,.95)'],[.55,'rgba(214,140,50,.93)'],[.85,'rgba(110,60,22,.9)'],[1,'rgba(60,30,12,.4)']],hollow:'rgba(90,44,14,.5)',vein:'255,244,200',foam:['rgba(255,250,232,.95)','rgba(255,226,160,.8)'],lip:'rgba(255,248,226,.9)',spray:'255,246,220',boil:'255,236,190'}};
function lame(c,x,h,al,t,Pl){Pl=Pl||PAL.sea;if(al<=0||h<4)return;c.save();c.globalAlpha=clamp(al,0,1);c.translate(x,0);
  const G=G_,w=(i,a)=>Math.sin(t*7+i*1.7)*h*a,ds=clamp(h/150,.4,1);   // ds: the spray and the boil keep their proportions on the small waves
  const corps=(dx,dh,col)=>{const H_=h*dh;c.beginPath();c.moveTo(dx+h*2.7,G+10);c.bezierCurveTo(dx+h*1.8,G-H_*.08+w(1,.02),dx+h*1.05,G-H_*.34,dx+h*.7,G-H_*.8+w(2,.025));c.bezierCurveTo(dx+h*.45,G-H_*1.12+w(3,.02),dx+h*.05,G-H_*1.16,dx-h*.3,G-H_*.92+w(4,.02));c.bezierCurveTo(dx-h*.54,G-H_*.74,dx-h*.5,G-H_*.46+w(5,.02),dx-h*.28,G-H_*.48);c.bezierCurveTo(dx-h*.3,G-H_*.66,dx-h*.1,G-H_*.79,dx+h*.09,G-H_*.7);c.bezierCurveTo(dx-h*.12,G-H_*.45,dx-h*.18,G-H_*.14,dx-h*.58,G+10);c.closePath();c.fillStyle=col;c.fill()};
  const deg=st=>{const g=c.createLinearGradient(0,G-h*1.1,0,G+10);st.forEach(([o,v])=>g.addColorStop(o,v));return g};
  corps(h*.34,1.1,deg(Pl.back));
  corps(0,1,deg(Pl.body));
  c.fillStyle=Pl.hollow;c.beginPath();c.moveTo(-h*.28,G-h*.48);c.bezierCurveTo(-h*.3,G-h*.66,-h*.1,G-h*.79,h*.09,G-h*.7);c.bezierCurveTo(h*.38,G-h*.6,h*.3,G-h*.2,-h*.05,G-h*.06);c.bezierCurveTo(h*.1,G-h*.35,h*.02,G-h*.58,-h*.28,G-h*.48);c.fill();
  c.lineCap='round';for(let i=0;i<11;i++){const u=(i/11+t*.55)%1;c.strokeStyle=`rgba(${Pl.vein},${.6*Math.sin(Math.PI*u)})`;c.lineWidth=.8+2.4*(1-u);c.beginPath();c.moveTo(h*(2.5-u*1.9),G-2-u*8);c.quadraticCurveTo(h*(1.15-u*.95),G-h*(.06+u*.66),h*(.55-u*.62),G-h*(.2+u*.82));c.stroke()}
  const P=[[h*.7,-.8],[h*.45,-.99],[h*.2,-1.07],[-h*.07,-1.04],[-h*.3,-.92],[-h*.46,-.77],[-h*.47,-.6],[-h*.34,-.49]];
  for(let i=0;i<P.length-1;i++)for(let j=0;j<5;j++){const u=j/5,px=lerp(P[i][0],P[i+1][0],u),py=G+h*lerp(P[i][1],P[i+1][1],u),r=h*(.016+.03*R_(i*7+j,3))*(1+.18*Math.sin(t*11+i*5+j));dot(c,px,py,r,Pl.foam[j%2])}
  c.strokeStyle=Pl.lip;c.lineWidth=2.2;c.beginPath();c.moveTo(h*2.7,G+8);c.bezierCurveTo(h*1.8,G-h*.08+w(1,.02),h*1.05,G-h*.34,h*.7,G-h*.8+w(2,.025));c.stroke();
  for(let i=0;i<70;i++){const u=(t*(1.1+R_(i,34))+R_(i,31))%1;dot(c,-h*.35+R_(i,32)*h*.9+u*h*.75,G-h*(1.02+R_(i,33)*.14)+u*u*h*.5,(.6+3.2*R_(i,35)*(1-u))*ds,`rgba(${Pl.spray},${1-u})`)}
  for(let i=0;i<34;i++){const u=(t*1.8+R_(i,41))%1,px=-h*.62+R_(i,42)*h*.85;dot(c,px-u*30*ds,G+6-Math.sin(Math.PI*u)*h*.16*R_(i,43),(2+7*R_(i,44)*(1-u))*ds,`rgba(${Pl.boil},${.8*(1-u)})`)}
  c.restore()}
/* the plank carried by a wave then thrown out of it: wave from `part` to `hit` (the wave's own times), shown from `pS`, thrown at `hit`, lands 1 s later; py = its height on the wave, ox = its place on the wave */
function plank(c,u,part,hit,pS,py,ox,IMP,W0){const pa=sm_(u,pS,.25);if(pa<=0||u>=hit+1)return;let x,y,an;
  if(u<hit){const k=clamp((u-part)/(hit-part)),front=lerp(870+XB,W0,k);x=Math.min(930+XB,front+ox);y=py+Math.sin(u*7)*12;an=-.35+Math.sin(u*5)*.15}
  else{const k=clamp((u-hit)/1.0),x0=W0+ox;x=lerp(x0,IMP.x+30,k);y=lerp(py,IMP.y,k*k)-Math.sin(Math.PI*k)*95;an=-.35+k*TAU*1.5;
    for(let j=1;j<5;j++){const v=Math.max(0,k-j*.045);plancheCale(lerp(x0,IMP.x+30,v),lerp(py,IMP.y,v*v)-Math.sin(Math.PI*v)*95,-.35+v*TAU*1.5,190,pa*(.22-j*.04))}}
  plancheCale(x,y,an,190,pa);c.save();c.globalAlpha=pa;for(let i=0;i<10;i++){const q=(u*2+R_(i,6))%1;dot(c,x+40+q*70,y+(R_(i,7)-.5)*40+q*q*50,3*(1-q),`rgba(224,255,246,${1-q})`)}c.restore();}
function scene(c,L,t){
  const IMP={x:HX+54,y:G_-88},W0=313,d=L.dt,u=t-d,fis=sm_(t,2.0,.28),gros=sm_(u,5.2,.3),ferme=1-sm_(u,9.2,.7);   // t: first blow, u: second blow (moved by d in Hard); W0: where the blade breaks (maquette 345)
  voile(c,.2*sm_(u,3.9,1)*(1-sm_(u,5.2,.3)));
  /* the crack: from the point of impact to the floor, it stays, the second blow widens it */
  if(fis>0){const P_=[X_,[893+XB,248],[920+XB,282],[884+XB,318],[906+XB,352],[872+XB,388],[882+XB,G_+2]],n=fis*(P_.length-1),L_=[P_[0]];
    for(let i=1;i<P_.length;i++){if(i<=n)L_.push(P_[i]);else{const q=n-i+1;if(q>0)L_.push([lerp(P_[i-1][0],P_[i][0],q),lerp(P_[i-1][1],P_[i][1],q)]);break}}
    c.save();c.globalAlpha=ferme;ln(c,L_,'#02080c',14+18*gros);ln(c,L_,'rgba(110,230,215,.8)',6+10*gros);ln(c,L_,'#eafff8',1.8+2*gros);
    [[1,-1],[3,1],[5,-1]].forEach(([i,dd])=>{if(L_[i])ln(c,[L_[i],[L_[i][0]+dd*(26+20*gros),L_[i][1]-14],[L_[i][0]+dd*(40+34*gros),L_[i][1]+4]],'#eafff8',1.4+gros)});c.restore();
    gl(c,893+XB,330,90+80*gros,'150,240,225',.45*ferme)}
  /* the blows of the fist, the water that spurts out of the crack and becomes the wave */
  [[t,2.0,3.2,180,1],[u,5.2,6.8,330,1.8]].forEach(([w,f,h,haut,pw])=>{const e=w-f;
    if(e>=0&&e<=.55){gl(c,X_[0],X_[1],90*pw,'230,255,250',1-e/.35);ring(c,X_[0],X_[1],e*240*pw,e*240*pw,`rgba(224,255,246,${1-e/.55})`,8*pw);sparks(c,X_[0],X_[1],e/.55,22,110*pw,'#eafff8',3);
      for(let i=0;i<12;i++){c.save();c.translate(X_[0]-R_(i,3)*190*e*pw,X_[1]+(R_(i,4)-.5)*180*e+420*e*e);c.rotate(e*9+i);c.fillStyle='#4a2a1e';c.fillRect(-9*pw,-3,18*pw,6);c.restore()}}
    const part=f+.3,ee=w-part,jet=sm_(w,f+.1,.15)*(1-sm_(w,part+.25,.35));
    if(jet>0)for(let i=0;i<40;i++){const q=(w*2.2+R_(i,2))%1;dot(c,890+XB-q*130*R_(i,3),lerp(240,G_,R_(i,4))+q*q*90,2+6*(1-q),`rgba(224,255,246,${jet*(1-q)})`)}
    if(ee<0)return;const k=clamp(ee/(h-part)),gr=haut*(.25+.75*eo_(clamp(k*1.4))),brise=1-sm_(w,h+.04,.4),front=lerp(870+XB,W0,k);
    if(brise>0)lame(c,front+gr*.5,gr*(.55+.45*brise),.97*brise,w);if(w>h)sparks(c,W0,G_-90,(w-h)/.6,34,190,'#e8fff6',3)});
  /* the planks: carried by the wave, then thrown out of it (the second one always, the first one in Hard) */
  if(L.p1)plank(c,t,2.3,3.2,2.5,G_-.8*180,270*180/330,IMP,W0);
  plank(c,u,5.5,6.8,5.75,G_-262,270,IMP,W0);
  for(const w of L.p1?[t-4.2,u-7.8]:[u-7.8]){if(w>0&&w<.7){sparks(c,IMP.x,IMP.y,w/.7,24,170,'#e8fff6',7);[-1,1].forEach(dd=>plancheCale(IMP.x+30+dd*20+w*(dd>0?90:-30),IMP.y+dd*50*w+260*w*w,w*9*dd,95,1-w/.7))}}
  flash(c,'190,245,235',sm_(u,6.8,.12)*(1-sm_(u,6.92,.8))*.4);
  pluie(c,u,sm_(u,6.8,.3)*(1-sm_(u,9.2,.8)))}
/* one-shot effects (screen shake of the maquette's `sh`, and the sounds) */
function events(L,t){const E=L.ev||(L.ev={}),d=L.dt,u=t-d;
  const A=[[2.0,18,'slam'],[2.1,0,'crackRun'],[2.3,0,'rumble'],[3.2,12,'step']].map(x=>[x[0],x[1],x[2]]);
  if(L.p1)A.push([3.2,0,'whoosh'],[4.2,0,'chunk']);
  A.push([5.2+d,26,'slam'],[5.3+d,0,'crackRun'],[5.5+d,0,'rumble'],[6.8+d,18,'whoosh'],[7.8+d,16,'chunk']);
  A.forEach(([a,f,fx],i)=>{if(t>=a&&!E[i]){E[i]=1;if(f)S.shake=Math.max(S.shake,f/1.67);MUSIC.fx(fx)}})}
const on=(c,gy,x,h,a,t,pal)=>{c.save();c.translate(0,gy-G_);lame(c,x,h,a,t,PAL[pal||'sea']);c.restore()};
return{draw(){const L=lameLive();if(!L)return;const t=(gt-lameT0(L))/L.f;events(L,t);ctx.save();ctx.translate(0,6);scene(ctx,L,t);ctx.restore()},
  wave(x,h,a){on(ctx,GY,x,h,a*ctx.globalAlpha,gt,'sea')},on}})();
const lameDraw=LAMEFX.draw,lameWave=LAMEFX.wave,lameOn=LAMEFX.on;
