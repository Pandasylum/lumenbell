/* Phase III · forme I (combat du Phare) : dessin des maquettes « c2-combats » (P3 · le Phare, retouches du 28/11) et « A18 » (décor).
   Le code de dessin est celui des maquettes, repris tel quel (lignes copiées, noms inchangés) ; le jeu garde ses règles, ses temps et ses poses.
   Tout ce qui ne bouge pas est pré-calculé une fois (ciel, mer, plancher, bâton, pièces, chaînes, racines, fenêtres), au premier appel (DA3()).
   Repère de maquette : sol G = 424, tour en TX = 686 ; le jeu décale le tout (41-beacon-da-game.js). */
const DA3=(()=>{let L=null;const bati=()=>{
const nouvCalque=()=>document.createElement('canvas');   // un seul point de création des calques de cette phase
/* >>> en-tête de la maquette (M3) */
const W=960,H=540,G=424,TAU=Math.PI*2;
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const S=d=>new Path2D(d);
function lg(c,x0,y0,x1,y1,st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(...s));return g}
function glow(c,x,y,r,rgb,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function brush(c,path,box,n,col,seed,ang,len,w){const r=rnd(seed);c.save();c.clip(path);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
function ridge(c,base,amp,seed,col){const r=rnd(seed),p=new Path2D();p.moveTo(0,H);let y=base,x=0;p.lineTo(0,y);while(x<W){const step=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+step*.55,(y+ny)/2+(r()-.35)*10,x+step,ny);x+=step;y=ny}p.lineTo(W+40,H);p.closePath();c.fillStyle=col;c.fill(p);return p}
/* >>> outils de pièce (M3) */
const K=5/3;
const P=d=>new Path2D(d);
function calque(fn){const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);fn(x);return e}
function pose(c,e,a=1){c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.drawImage(e,0,0);c.restore()}
/* un seul liseré de lumière : le bord de la silhouette tourné vers la source */
function lisere(src,dx,dy,col){const e=nouvCalque();e.width=src.width;e.height=src.height;const x=e.getContext('2d');x.drawImage(src,0,0);x.globalCompositeOperation='destination-out';x.drawImage(src,dx*K,dy*K);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,e.width,e.height);return e}
/* pièce : aplat, ombre portée sur ce qui est dessous seulement, quelques plans nets */
function pc(c,d,fill,plans=[],ao=8){const p=P(d);c.save();c.globalCompositeOperation='source-atop';c.shadowColor='rgba(5,0,14,.9)';c.shadowBlur=ao*K;c.shadowOffsetY=2.5*K;c.fillStyle='rgba(8,0,18,.75)';c.fill(p);c.restore();
 c.fillStyle=fill;c.fill(p);c.save();c.clip(p);plans.forEach(([d2,col,f])=>{c.save();if(f)c.filter=`blur(${f*K}px)`;c.fillStyle=col;c.fill(P(d2));c.restore()});c.restore();return p}
function tr(c,d,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(P(d))}
function touches(c,box,n,col,seed,ang,len,w){const r=rnd(seed);c.save();c.globalCompositeOperation='source-atop';c.lineCap='round';c.strokeStyle=col;for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.globalAlpha=.2+r()*.8;c.lineWidth=w*(.35+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*4,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
function teinte(c,g,box){c.save();c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(...box);c.restore()}
function feu(c,d,w,hot){const p=P(d);c.save();c.lineCap='round';c.lineJoin='round';c.shadowColor='#ff4a12';c.shadowBlur=9*K*hot;c.strokeStyle='#e9561b';c.lineWidth=w*hot;c.stroke(p);c.shadowBlur=0;c.strokeStyle='#ffc27a';c.lineWidth=w*.36;c.stroke(p);c.restore()}
function chaine(c,p,n,s,col,hi){const f=u=>{const v=1-u;return [0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n),plat=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));
 c.strokeStyle='#14091a';c.lineWidth=s*.72;c.beginPath();c.ellipse(0,0,s,plat?s*.66:s*.15,0,0,TAU);c.stroke();c.strokeStyle=col;c.lineWidth=s*.4;c.stroke();c.strokeStyle=hi;c.lineWidth=s*.13;c.beginPath();c.ellipse(0,-.6,s,plat?s*.66:s*.15,0,Math.PI*1.05,Math.PI*1.75);c.stroke();c.restore();q=r}}

/* >>> pièces de l'Ancien reprises par la tour (M3) */
const AX=676, HT='#6ff0ff';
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
  c.save();c.globalCompositeOperation='source-atop';glow(c,cx-12,y,w*.7,'80,225,255',.38);c.restore();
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

/* >>> la tour (M3) : temps, calques de pièce, liste, tentacule */
const TX=686, GOR='#ffe9a0', CRM='#fffbea';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lp=(a,b,k)=>a+(b-a)*k;
const eio=k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2, eo=k=>1-(1-k)*(1-k), ei=k=>k*k;
const seg01=(t,a,d)=>cl((t-a)/d);
function couche(){const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);return [e,x]}

/* ---------- le décor : les récifs, la mer retirée, une lune immense derrière le Phare ---------- */
function piece(fn,px,py,w=360,h=360,rim=true,tex=true){
  const e=nouvCalque();e.width=Math.round(w*K);e.height=Math.round(h*K);const x=e.getContext('2d');
  x.setTransform(K,0,0,K,(w/2-px)*K,(h/2-py)*K);fn(x);
  const box=[px-w/2,py-h/2,w,h];
  if(tex){touches(x,box,Math.round(w*h/190),'rgba(224,132,80,.10)',201+(w|0),1.5,14,3);touches(x,box,Math.round(w*h/240),'rgba(2,6,10,.20)',207+(h|0),1.6,16,3.4);touches(x,box,Math.round(w*h/760),'rgba(90,180,160,.11)',213,1.57,18,2.4)}
  const out=nouvCalque();out.width=e.width;out.height=e.height;const o=out.getContext('2d');o.drawImage(e,0,0);
  if(rim){const a=lisere(e,-1.7,1.3,'#b8f2dc'),b=lisere(e,1.4,.5,'#ffd890');o.globalAlpha=.9;o.drawImage(a,0,0);o.globalAlpha=.24;o.drawImage(b,0,0)}
  return{img:out,w,h,px,py}}
function mettre(c,p,q){if(!p||q.a===0)return;c.save();c.translate(q.x,q.y);c.rotate(q.r||0);c.scale(q.sx??q.s??1,q.sy??q.s??1);if(q.a!=null)c.globalAlpha*=q.a;c.drawImage(p.img,-p.w/2,-p.h/2,p.w,p.h);c.restore()}

const seg_=(c,d,l,col)=>pc(c,d,col||FE_F,l,12);
function gAnneau(c,w){const yy=0;pc(c,`M${-w} ${yy+12}C${-w-6} ${yy+4} ${-w-4} ${yy-6} ${-w+2} ${yy-12}Q0 ${yy-26} ${w-2} ${yy-12}C${w+5} ${yy-5} ${w+6} ${yy+4} ${w} ${yy+12}Q0 ${yy-2} ${-w} ${yy+12}Z`,lg(c,-w,0,w,0,[[0,'#5c3427'],[.45,FE],[1,'#120c12']]),[[`M${-w} ${yy+12}C${-w-6} ${yy+4} ${-w-4} ${yy-6} ${-w+2} ${yy-12}L${-w+15} ${yy-17}Q${-w+7} ${yy-5} ${-w+12} ${yy+7}Z`,RLIT],[`M${w*.35} ${yy-22}L${w-2} ${yy-12}C${w+6} ${yy-3} ${w+5} ${yy+5} ${w} ${yy+12}L${w*.4} ${yy+4}Z`,ARM_]],9);
  tr(c,`M${-w+1} ${yy+9}Q0 ${yy-4} ${w-1} ${yy+9}`,'rgba(6,2,5,.8)',3);tr(c,`M${-w+3} ${yy-11}Q0 ${yy-24} ${w-3} ${yy-11}`,'rgba(255,174,122,.45)',1.3);riv(c,[[-w*.55,yy-5],[w*.2,yy-9]],2)}
function gPied(c){pc(c,'M-34 -34C-38 -24 -48 -16 -58 -4L-56 6L-38 1L-30 8L-8 3L6 9L26 3L42 8L50 -2C40 -14 34 -22 32 -34Q0 -46 -34 -34Z',lg(c,-55,-30,45,0,[[0,'#4e2d24'],[1,'#150e14']]),[['M-34 -34C-38 -24 -48 -16 -58 -4L-40 -9C-32 -18 -24 -28 -18 -38Z',RLIT],['M18 -40C26 -22 36 -10 50 -2L42 8L24 -2Z',ARM_]],10);tr(c,'M-52 -7Q-4 -24 45 -7','rgba(8,3,6,.85)',3);riv(c,[[-36,-12],[-8,-18],[22,-15]],2.2)}
function gCageFond(c){const g=c.createRadialGradient(0,0,2,0,0,46);g.addColorStop(0,'#0f6f8c');g.addColorStop(.6,'#083746');g.addColorStop(1,'#031219');c.fillStyle=g;c.fill(P('M-34 -34Q0 -46 34 -34L34 34Q0 22 -34 34Z'))}
function gCageFace(c){
  ['M-24 -38Q-33 0 -24 30','M0 -41Q-6 -2 1 28','M24 -38Q32 0 24 31'].forEach(d=>{tr(c,d,'#0d0709',8);c.save();c.translate(-2,0);tr(c,d,'rgba(255,174,122,.55)',1.2);c.restore()});
  const bord=(y)=>{pc(c,`M-44 ${y}Q0 ${y-17} 44 ${y}L42 ${y+13}Q0 ${y-3} -42 ${y+13}Z`,lg(c,-44,y,44,y,[[0,'#6a3a29'],[1,'#1c1218']]),[[`M-44 ${y}Q0 ${y-17} 44 ${y}L44 ${y+3}Q0 ${y-13} -44 ${y+3}Z`,'rgba(255,176,122,.6)']],8);riv(c,[[-30,y+1],[0,y-4],[30,y+1]],2.2)};
  bord(-44);bord(30);
  pc(c,'M-44 -32L-34 -34L-30 -8L-38 2L-31 12L-35 33L-44 32Z','#3a2220',[['M-44 -32L-38 -33L-40 32L-44 32Z',RLIT]],6);
  pc(c,'M44 -32L34 -34L29 -14L39 -4L30 8L35 33L44 32Z','#2c1a1f',[],6)}
function gTete(c){
  tr(c,'M-13 -76a13 13 0 0 1 26 0','#120a0c',13);tr(c,'M-13 -76a13 13 0 0 1 26 0','#4a2c24',7);
  pc(c,'M-54 2Q0 -24 54 2Q0 26 -54 2Z','#08040a',[],12);
  c.save();c.globalCompositeOperation='source-atop';glow(c,-8,6,42,'255,196,120',.75);c.restore();
  const lev='M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q28 -80 38 -52C46 -28 46 -6 60 5L48 4L42 19L32 3L20 6L12 -4L0 4L-10 -5L-18 8L-26 1L-34 22L-44 4Z';
  pc(c,lev,lg(c,-52,-70,42,10,[[0,'#7a442e'],[.5,'#38211f'],[1,'#180e14']]),[['M-60 5C-46 -6 -46 -28 -38 -52Q-28 -80 0 -80Q-20 -68 -26 -44C-30 -24 -30 -10 -34 -2Z',RLIT],['M16 -78Q32 -72 38 -52C46 -28 46 -6 60 5L24 -4C30 -32 26 -58 16 -78Z',ARM_]],16);
  tr(c,'M-47 -13Q0 -34 47 -13','rgba(8,3,6,.9)',3.6);tr(c,'M-47 -16Q0 -37 47 -16','rgba(255,174,122,.45)',1.3);tr(c,'M-37 -52Q0 -68 37 -52','rgba(8,3,6,.8)',2.8);
  c.save();c.translate(0,-3);tr(c,'M-31 -28l3 -9 3 9M-19 -30v-9l6 5M-7 -31l5 -9v9l-5 -9M6 -31v-9h6l-3 5M18 -29l3 -9 4 5 -4 5z','rgba(10,4,6,.9)',1.8);c.restore();
  c.save();c.shadowColor='#ffc873';c.shadowBlur=12*K;c.fillStyle='#ffd89c';c.fill(P('M-40 2Q-12 -15 22 -1Q-10 5 -40 2Z'));c.restore();
  tr(c,'M-6 2L-4 20','#12090c',6);pc(c,'M-4 10L1 16L11 18L4 23L6 31L-2 26L-9 33L-9 24L-17 21L-9 17Z','#1c1014',[],5);
  berniques(c,32,-14,26,22,6,23);coul(c,[[-22,-66,40,5],[2,-56,34,3,VG],[26,-48,34,4]])}

const PC={
  ancre:piece(c=>ancre(c),20,-190,470,440),
  pied:piece(gPied,0,-14,150,100),
  anneau:piece(c=>gAnneau(c,30),0,0,90,70),
  t0:piece(c=>{etage(c,0,-116,108,60,'#5c3426',3);berniques(c,56,-136,50,26,9,5)},0,-116,260,200),
  t1:piece(c=>{etage(c,-2,-164,99,62,'#623727',8);berniques(c,-72,-182,22,20,5,9)},-2,-164,240,200),
  t2:piece(c=>etage(c,-5,-216,90,60,'#6a3b29',13),-5,-216,230,200),
  cageFond:piece(gCageFond,0,0,110,110,false,false),
  cageFace:piece(gCageFace,0,0,120,120),
  tete:piece(gTete,0,-30,170,170),
  yL:piece(c=>pc(c,'M-44 -266Q-74 -278 -102 -264L-108 -240L-86 -228Q-64 -234 -46 -230Z','#2e1d1f',[['M-44 -266Q-74 -278 -102 -264L-101 -258Q-74 -269 -46 -258Z',RLIT2]],10),-75,-248,100,90),
  yR:piece(c=>{pc(c,'M30 -270Q76 -276 112 -256L122 -232L104 -212Q70 -226 36 -224Z',lg(c,30,-272,115,-215,[[0,'#5c3427'],[1,'#22151b']]),[['M30 -270Q76 -276 112 -256L110 -249Q74 -266 32 -261Z',RLIT]],12);tr(c,'M40 -247Q74 -250 102 -236','rgba(8,3,6,.85)',3);riv(c,[[46,-260],[68,-261],[46,-235]],3)},75,-245,130,100),
  epL:piece(c=>epaule(c,0,0,0,1,true),0,-18,150,130),
  epR:piece(c=>{epaule(c,0,0,0,1,false);berniques(c,16,-22,34,22,8,41)},0,-18,150,130),
  brasLH:piece(c=>{seg_(c,'M-86 -262C-114 -258 -134 -228 -146 -198L-120 -184C-108 -208 -92 -226 -70 -234Z',[['M-86 -262C-114 -258 -134 -228 -146 -198L-137 -193C-124 -220 -106 -242 -84 -252Z',RLIT2]]);pc(c,'M-152 -200a21 21 0 1 0 42 0a21 21 0 1 0 -42 0','#39231f',[],8);riv(c,[[-131,-200]],5)},-110,-225,140,140),
  brasLB:piece(c=>{seg_(c,'M-146 -196C-166 -182 -180 -164 -188 -146L-156 -126C-144 -144 -130 -160 -112 -176Z',[['M-146 -196C-166 -182 -180 -164 -188 -146L-178 -140C-168 -160 -154 -178 -136 -190Z',RLIT]],FE);pc(c,'M-196 -154Q-170 -150 -151 -130L-158 -116Q-178 -134 -204 -140Z','#4a2a22',[],6);pc(c,'M-196 -132L-178 -148L-156 -140L-148 -122L-160 -106L-184 -106L-198 -118Z',FE,[['M-196 -132L-178 -148L-166 -144L-188 -120L-198 -118Z',RLIT]],10)},-165,-150,130,120),
  harpon:piece(c=>{tr(c,'M-130 -214L-222 -52','#120a0c',13);tr(c,'M-130 -214L-222 -52','#52301f',8);tr(c,'M-133 -214L-224 -55','rgba(232,150,92,.55)',1.6);pc(c,'M-248 -6L-244 -56L-236 -46L-236 -78L-222 -56L-214 -52L-196 -66L-204 -40L-194 -42Z',lg(c,-248,-6,-200,-70,[[0,'#a8765c'],[.35,'#4e2d24'],[1,'#1e1216']]),[['M-248 -6L-214 -52L-196 -66L-204 -40Z',ARM_]],6);tr(c,'M-248 -6L-244 -56L-236 -47L-236 -77L-223 -57','rgba(255,214,170,.85)',1.3);chaine(c,[[-214,-66],[-238,-130],[-150,-96],[-170,-132]],13,5.4,'#6e4636','#e2a07a')},-185,-110,200,260),
  brasRH:piece(c=>{seg_(c,'M80 -250C116 -248 144 -218 148 -184L102 -172C100 -196 88 -212 70 -220Z',[['M80 -250C116 -248 144 -218 148 -184L136 -181C130 -212 108 -236 76 -240Z',RLIT2]],FE);pc(c,'M72 -236a27 27 0 1 0 54 0a27 27 0 1 0 -54 0',lg(c,76,-262,122,-212,[[0,'#693a29'],[1,'#1c1016']]),[['M72 -236Q80 -268 118 -256Q88 -254 84 -226Z',RLIT]],12);riv(c,[[99,-236]],7);pc(c,'M100 -180a27 27 0 1 0 54 0a27 27 0 1 0 -54 0',lg(c,105,-205,150,-155,[[0,'#5c3427'],[1,'#1c1016']]),[['M100 -180Q108 -212 144 -202Q116 -200 112 -170Z',RLIT]],12);riv(c,[[127,-180]],7)},110,-212,150,150),
  poing:piece(c=>{pc(c,'M108 -166C108 -144 100 -122 96 -102L166 -92C166 -122 160 -150 148 -166Q128 -176 108 -166Z',lg(c,100,-170,165,-95,[[0,'#56301f'],[.5,'#2c1b1f'],[1,'#160d13']]),[['M108 -166C108 -144 100 -122 96 -102L112 -100C114 -126 120 -148 126 -171Z',RLIT],['M148 -166C160 -150 166 -122 166 -92L142 -95C146 -124 142 -150 134 -170Z',ARM_]],16);pc(c,'M90 -110Q130 -124 172 -100L170 -78Q130 -100 88 -88Z','#4a2a22',[['M90 -110Q130 -124 172 -100L171 -94Q130 -117 89 -103Z','rgba(255,168,112,.55)']],8);riv(c,[[104,-100],[130,-104],[157,-95]],3);['M92 -86l22 -4 4 34q-3 12 -13 12t-14 -12Z','M115 -92l23 0 2 40q-3 12 -13 12t-12 -12Z','M139 -90l22 5 -1 33q-4 11 -13 10t-11 -13Z'].forEach((d,i)=>pc(c,d,['#3a2423','#332022','#2a1a1f'][i],[[d,`rgba(206,112,66,${.22-i*.06})`]],8));tr(c,'M93 -68l24 -2M117 -68l22 1M138 -67l22 3','rgba(8,3,6,.8)',2.6);tr(c,'M96 -92Q130 -106 168 -80','#12090c',10);tr(c,'M96 -92Q130 -106 168 -80','#7c4c38',5);chaine(c,[[158,-82],[170,-62],[160,-48],[166,-30]],4,6,'#7c4c38','#eaa47c')},130,-100,140,170),
  cape:piece(c=>{pc(c,'M-124 -238C-142 -208 -136 -172 -146 -126L-134 -140L-130 -114L-122 -142L-112 -122L-114 -158C-110 -186 -108 -212 -100 -234Z',lg(c,0,-238,0,-116,[[0,'#2c3668'],[1,'#151a3c']]),[['M-124 -238C-142 -208 -136 -172 -144 -130L-135 -142C-130 -182 -128 -208 -114 -234Z','rgba(130,148,220,.35)']],7)},-122,-176,70,150,true,false),
  veilleuse:piece(c=>{chaine(c,[[48,-132],[49,-122],[47,-112],[48,-102]],3,4.5,'#6e4636','#e2a07a');c.fillStyle='#0a0709';c.fill(P('M38 -94L58 -94L56 -70L40 -70Z'));tr(c,'M38 -94L40 -70M48 -94V-70M58 -94L56 -70M38 -94H58M40 -70H56','#8a6440',2);pc(c,'M35 -93Q42 -96 44 -103L52 -103Q54 -96 61 -93Z','#6a4a32',[],4)},48,-100,50,90,true,false),
};

/* ---------- les trois états : l'Ancien debout, la tour, l'éclatement ---------- */
/* [nom, calque, pose Ancien, pose tour, départ (s de la cinématique 1), durée, hauteur de l'arc] ; positions relatives au pied */
const A=(x,y,r=0,s=1,o)=>({x,y,r,sx:s,sy:s,...o});
const R2=(x,y,sx,sy,r=0)=>({x,y,r,sx,sy});
const anneauE=(px,py,sc,k)=>{const w=[31,28,30][k],yy=[-36,-64,-91][k];return R2(px,py+(yy-12)*sc,w/30*sc,sc)};
const LISTE=[
 ['ancre','ancre',A(20,-190),A(150,-104,-.5,.66),8.4,.8,110],
 ['piedL','pied',A(-48,-26,0,.98),A(-126,-14,-.06,1.05),5.0,.9,40],
 ['rL0','anneau',anneauE(-48,-12,.98,0),R2(0,-72,2.15,.86),5.3,.9,90],
 ['rL1','anneau',anneauE(-48,-12,.98,1),R2(0,-87,2.0,.82),5.52,.9,90],
 ['rL2','anneau',anneauE(-48,-12,.98,2),R2(0,-160,1.8,.8),6.02,.9,90],
 ['brasLH','brasLH',A(-110,-225),A(-86,-132,-.1,1.04),7.5,.9,60],
 ['brasLB','brasLB',A(-165,-150),A(-122,-58,.24,1.06),7.7,.9,60],
 ['harpon','harpon',A(-185,-110),A(-186,-84,-.4,.82),5.2,.9,120],
 ['yL','yL',A(-75,-248),A(-64,-286,-.12,1.1),7.2,.9,70],
 ['epL','epL',R2(-106,-250,.96,.96,-.46),R2(-122,-284,.98,.98,1.12),7.3,.9,70],
 ['piedR','pied',A(50,-14,0,1.12),A(122,-14,.06,1.1),5.15,.9,40],
 ['t0','t0',A(0,-116),A(0,-8,0,.96),4.9,.9,20],
 ['rR0','anneau',anneauE(50,2,1.12,0),R2(0,-174,1.68,.78),6.24,.9,90],
 ['rR1','anneau',anneauE(50,2,1.12,1),R2(0,-232,1.5,.74),6.72,.9,90],
 ['rR2','anneau',anneauE(50,2,1.12,2),R2(0,-245,1.38,.72),6.94,.9,90],
 ['t1','t1',A(-2,-164),A(0,-99,0,.82),5.9,.9,40],
 ['t2','t2',A(-5,-216),A(0,-186,0,.68),6.6,.9,50],
 ['cage','cage',A(-12,-192,0,.94),A(0,-286,0,1.04),7.0,1,80],
 ['veilleuse','veilleuse',A(48,-100),A(80,-262,.05,1),8.6,.9,50],
 ['tete','tete',R2(...(()=>{const a=-.3,s=1.06;return[-34+30*Math.sin(a)*s,-254-30*Math.cos(a)*s,s,s,a]})()),R2(0,-362,.92,.92,-.02),8.1,1.1,110],
 ['cape','cape',A(-122,-176),A(-82,-242,.08,.9),8.8,.9,40],
 ['yR','yR',A(75,-245),A(64,-286,.12,1.1),7.35,.9,70],
 ['brasRH','brasRH',A(110,-212),A(86,-132,.1,1.04),7.9,.9,60],
 ['poing','poing',A(130,-100),A(120,-52,-.2,1),5.1,.9,120],
 ['epR','epR',R2(102,-250,1.22,1.22,.34),R2(124,-284,1.02,1.02,-1.12),7.55,.9,70],
];
const mix=(a,b,k)=>({x:lp(a.x,b.x,k),y:lp(a.y,b.y,k),r:lp(a.r||0,b.r||0,k),sx:lp(a.sx,b.sx,k),sy:lp(a.sy,b.sy,k)});
const HC={x:-12,y:-192};  // le cœur
const eclat=(e,i,k=1)=>{const dx=e.x-HC.x,dy=e.y-HC.y,l=Math.hypot(dx,dy)||1;return{...e,x:e.x+dx/l*62*k+(i%3-1)*8*k,y:Math.min(e.y+dy/l*46*k-30*k,-6),r:e.r+(i%2?.4:-.4)*k}};
const SOUCHE=new Set(['t0','t1','t2','poing','harpon','piedL','piedR','rL0','rL1','rL2','rR0']);  // restent au récif quand la tour éclate

/* ---------- la Sans-Fond : une cloche vivante, un gouffre au milieu, la lumière volée au fond (fixe : elle ne pulse pas) ---------- */
function tentacule(c,p0,p1,p2,p3,w,a,crocs){const f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*p0[k]+3*v*v*u*p1[k]+3*v*u*u*p2[k]+u*u*u*p3[k])};
  const n=18,L=[],Rr=[];for(let i=0;i<=n;i++){const u=i/n,q=f(u),q2=f(Math.min(1,u+.02)),q1=f(Math.max(0,u-.02));const dx=q2[0]-q1[0],dy=q2[1]-q1[1],l=Math.hypot(dx,dy)||1,e=w*(1-u*.9)/2;L.push([q[0]-dy/l*e,q[1]+dx/l*e]);Rr.push([q[0]+dy/l*e,q[1]-dx/l*e])}
  c.save();c.globalAlpha*=a;c.beginPath();c.moveTo(...L[0]);L.forEach(p=>c.lineTo(...p));Rr.reverse().forEach(p=>c.lineTo(...p));c.closePath();c.fillStyle='#04202b';c.fill();c.strokeStyle='rgba(134,240,232,.55)';c.lineWidth=1.1;c.stroke();
  for(let i=2;i<n-1;i+=3){const q=f(i/n);c.fillStyle='rgba(160,248,255,.85)';c.beginPath();c.arc(q[0],q[1],Math.max(.8,w*.09*(1-i/n)),0,TAU);c.fill();
    if(crocs){const o=L[i],dx=o[0]-q[0],dy=o[1]-q[1];c.fillStyle='#d4f6ee';c.beginPath();c.moveTo(o[0]-dy*.5,o[1]+dx*.5);c.lineTo(o[0]+dx*1.5,o[1]+dy*1.5+4);c.lineTo(o[0]+dy*.5,o[1]-dx*.5);c.fill()}}
  c.restore()}
function sansFond(c,x,y,r,t,a=1,ouvert=1,Q={}){if(a<=0||r<2)return;const pli=Q.pli||0,clos=Q.clos||0,lum=Q.lum??1;c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(Q.rot||0);
  if(lum>0)glow(c,0,0,r*2.6,'70,215,255',.34*lum);c.scale(lp(1,.52,pli),lp(1,1.34,pli));
  const w=(k,m=1)=>Math.sin(t*1.7*m+k)*r*.18;
  /* filaments du fond */
  for(let k=0;k<9;k++){const u=(k-4)/4;tentacule(c,[u*r*.95,r*.18],[u*r*1.5+w(k),r*.9],[u*r*1.1-w(k+2),r*1.7],[u*r*1.65+w(k+4),r*(2.3+(k%3)*.3)*(.5+.5*ouvert)],r*.13,.85,false)}
  /* quatre bras à crochets */
  [-1,-.42,.42,1].forEach((u,k)=>tentacule(c,[u*r*.5,r*.15],[u*r*1.9+w(k,.7),r*.2],[u*r*2.1-w(k+1,.8),r*(1.2+(k%2)*.4)],[u*r*1.35+w(k+3),r*(1.7+(k%2)*.3)*(.4+.6*ouvert)],r*.34,1,ouvert>.6));
  /* le manteau */
  const dome=new Path2D(`M${-r*1.28} ${r*.2}C${-r*1.34} ${-r*.82} ${-r*.66} ${-r*1.16} 0 ${-r*1.18}C${r*.66} ${-r*1.16} ${r*1.34} ${-r*.82} ${r*1.28} ${r*.2}`
    +`L${r*1.06} ${r*.1}L${r*.94} ${r*.56}L${r*.7} ${r*.16}L${r*.44} ${r*.44}L${r*.24} ${r*.18}L0 ${r*.6}L${-r*.24} ${r*.18}L${-r*.44} ${r*.44}L${-r*.7} ${r*.16}L${-r*.94} ${r*.56}L${-r*1.06} ${r*.1}Z`);
  c.fillStyle=lg(c,0,-r*1.18,0,r*.5,[[0,'#0f5a68'],[.5,'#083440'],[1,'#03161f']]);c.fill(dome);
  c.save();c.clip(dome);c.fillStyle='rgba(150,240,226,.2)';c.fill(new Path2D(`M${-r*1.3} ${r*.2}C${-r*1.34} ${-r*.9} ${-r*.5} ${-r*1.2} ${r*.1} ${-r*1.18}C${-r*.5} ${-r} ${-r*.96} ${-r*.55} ${-r*.92} ${r*.2}Z`));
    c.fillStyle='rgba(0,3,10,.45)';c.fill(new Path2D(`M${r*.4} ${-r*1.15}C${r*1.1} ${-r*.9} ${r*1.4} ${-r*.3} ${r*1.28} ${r*.5}L${r*.8} ${r*.3}C${r} ${-r*.4} ${r*.8} ${-r*.85} ${r*.4} ${-r*1.15}Z`));
    for(let k=-4;k<=4;k++){if(!k)continue;c.strokeStyle='rgba(2,14,20,.75)';c.lineWidth=r*.045;c.beginPath();c.moveTo(0,-r*1.18);c.quadraticCurveTo(k*r*.3,-r*.7,k*r*.31,r*.4);c.stroke()}
  c.restore();
  c.strokeStyle='rgba(190,252,236,.8)';c.lineWidth=Math.max(1,r*.025);c.stroke(dome);
  /* le gouffre : une gueule sans fond, la lumière volée tout au bout */
  const gy=-r*.34,rx=r*.6*(.5+.5*ouvert),ry=r*.5*(.18+.82*ouvert);
  c.fillStyle='#000409';c.beginPath();c.ellipse(0,gy,rx,ry,0,0,TAU);c.fill();
  c.save();c.beginPath();c.ellipse(0,gy,rx,ry,0,0,TAU);c.clip();c.globalAlpha*=lum;
    for(let k=3;k>0;k--){c.strokeStyle=`rgba(60,200,255,${.1+.08*(3-k)})`;c.lineWidth=r*.03;c.beginPath();c.ellipse(0,gy+(3-k)*r*.035,rx*k/3.6,ry*k/3.6,0,0,TAU);c.stroke()}
    const g=c.createRadialGradient(0,gy+r*.07,0,0,gy+r*.07,r*.2);g.addColorStop(0,'#f2ffff');g.addColorStop(.4,'#6ff0ff');g.addColorStop(1,'rgba(10,90,130,0)');c.fillStyle=g;c.fillRect(-r,gy-r,r*2,r*2);c.restore();
  const nd=16;for(let k=0;k<nd;k++){const a2=k/nd*TAU+.1,bx=Math.cos(a2)*rx,by=gy+Math.sin(a2)*ry,l=(k%2?.36:.52)*ouvert;const px=-Math.sin(a2),py=Math.cos(a2)*.8;
    c.fillStyle='#dffaf2';c.beginPath();c.moveTo(bx+px*r*.07,by+py*r*.07);c.lineTo(bx*(1-l),gy+(by-gy)*(1-l));c.lineTo(bx-px*r*.07,by-py*r*.07);c.fill()}
  c.strokeStyle='rgba(130,240,255,.8)';c.lineWidth=r*.03;c.beginPath();c.ellipse(0,gy,rx*1.04,ry*1.08,0,0,TAU);c.stroke();
  /* la gueule close : des pétales de chair qui se rabattent sur le gouffre */
  if(clos>0){const np=6;for(let k=0;k<np;k++){const a0=k/np*TAU-.52,a1=(k+1)/np*TAU-.52,am=(a0+a1)/2;const P0=[Math.cos(a0)*rx*1.08,gy+Math.sin(a0)*ry*1.12],P1=[Math.cos(a1)*rx*1.08,gy+Math.sin(a1)*ry*1.12],M=[Math.cos(am)*rx*1.1,gy+Math.sin(am)*ry*1.15];const T2=[M[0]*(1-clos),gy+(M[1]-gy)*(1-clos)];
      c.beginPath();c.moveTo(...P0);c.quadraticCurveTo(...M,...P1);c.lineTo(...T2);c.closePath();c.fillStyle=k%2?'#0b4350':'#082f3b';c.fill();c.strokeStyle='rgba(150,240,236,.55)';c.lineWidth=r*.022;c.stroke()}}
  /* les quatre boucles (le dessin d'origine) */
  [[-.86,-.52,-.7],[-.46,-.88,-.35],[.46,-.88,.35],[.86,-.52,.7]].forEach(([u,v,an])=>{c.strokeStyle='rgba(170,250,255,.8)';c.lineWidth=r*.04;c.beginPath();c.ellipse(u*r*.98,v*r*.95,r*.13,r*.07,an,0,TAU);c.stroke()});
  c.restore()}

/* ---------- effets, en aplats ---------- */
/* >>> fenêtres, pièces, chaînes (M3) */
function fenetres(c,a){if(a<=0)return;c.save();c.globalAlpha*=a;[[-46,-40,15],[4,-48,17],[48,-42,13],[-34,-128,14],[16,-134,15],[-18,-210,13],[24,-206,10]].forEach(([x,y,h])=>{glow(c,TX+x,G+y,26,'111,240,255',.5);c.fillStyle='#a9fbff';c.beginPath();c.moveTo(TX+x-4,G+y+h/2);c.lineTo(TX+x-4,G+y-h/3);c.quadraticCurveTo(TX+x,G+y-h*.8,TX+x+4,G+y-h/3);c.lineTo(TX+x+4,G+y+h/2);c.fill()});
  [-142,144].forEach(x=>{glow(c,TX+x,G-273,30,'111,240,255',.75);c.fillStyle='#d4feff';c.beginPath();c.ellipse(TX+x,G-273,6,13,x<0?1.12:-1.12,0,TAU);c.fill()});c.restore()}
const abs=q=>({...q,x:TX+q.x,y:G+q.y});
const P_={};LISTE.forEach(l=>P_[l[0]]=l);
const HEARTW={x:TX+HC.x,y:G+HC.y};
/* dessine l'ensemble des pièces ; coeur = {x,y,r,t,a} : la méduse logée dans la cage (ou la lueur de l'Ancien) */
function pieces(c,pose,coeur,ordre){for(const [nom,cal] of LISTE){const q=pose[nom];if(!q)continue;
  if(nom==='cage'){mettre(c,PC.cageFond,q);if(coeur){c.save();c.translate(q.x,q.y);c.rotate(q.r);c.beginPath();c.rect(-40*q.sx,-40*q.sy,80*q.sx,76*q.sy);c.clip();c.translate(-q.x,-q.y);
        if(coeur.ancien){glow(c,q.x,q.y,52,'111,240,255',.95);glow(c,q.x,q.y,18,'242,255,255',1)}else sansFond(c,coeur.x,coeur.y,coeur.r,coeur.t,1,coeur.o??.6);c.restore()}
      mettre(c,PC.cageFace,q);continue}
  mettre(c,PC[cal],q)}}
function chaines(c,k,a=1){if(a<=0)return;c.save();c.globalAlpha*=a;  /* bandoulière -> amarres vers les récifs */
  const m=(p,q)=>[lp(p[0],q[0],k),lp(p[1],q[1],k)];
  chaine(c,[m([TX+76,G-266],[TX-20,G-150]),m([TX+48,G-196],[TX-90,G-96]),m([TX-20,G-142],[TX-140,G-92]),m([TX-84,G-126],[TX-212,G+2])],17,7,'#7c4c38','#eaa47c');
  if(k>.5){c.globalAlpha*=(k-.5)*2;chaine(c,[[TX+22,G-150],[TX+96,G-96],[TX+150,G-80],[TX+224,G+2]],15,7,'#7c4c38','#eaa47c')}c.restore()}
/* >>> moteur de la maquette des combats */
const S01=(t,a,d)=>cl((t-a)/d);
const IMP={x:316,y:G-88},LAMP={x:327,y:G-166};
const OR='255,246,204';
function gl(c,x,y,r,rgb,a){if(r<=0||a<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${cl(a)})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
function ln(c,p,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
function ring(c,x,y,rx,ry,col,w){if(rx<=0||ry<=0)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke()}
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
function sparks(c,x,y,k,n,d,col,seed=1){if(k<=0||k>=1)return;for(let i=0;i<n;i++){const a=((i*2.399+seed)%TAU),r=d*eo(k)*(.45+((i*7+seed)%10)/18);ln(c,[[x+Math.cos(a)*r,y+Math.sin(a)*r*.8+k*k*24],[x+Math.cos(a)*(r+9*(1-k)),y+Math.sin(a)*(r+9*(1-k))*.8+k*k*24]],col,2.4*(1-k)+.4)}}
function bolt(c,a,b,w,al,seed){const p=[a];for(let i=1;i<7;i++){const u=i/7,j=Math.sin(seed*13+i*7.7)*16;p.push([lp(a[0],b[0],u)+j,lp(a[1],b[1],u)-j*.5])}p.push(b);c.save();c.globalAlpha=cl(al);ln(c,p,'rgba(90,220,255,.5)',w*3);ln(c,p,'#e8feff',w);c.restore()}
const bez=(a,m,b,k)=>[(1-k)*(1-k)*a[0]+2*(1-k)*k*m[0]+k*k*b[0],(1-k)*(1-k)*a[1]+2*(1-k)*k*m[1]+k*k*b[1]];
function vague(c,x,h,al,dir=1){if(al<=0||h<=1)return;c.save();c.translate(x,0);c.scale(dir,1);lameOn(c,G,0,h,al,typeof gt==='number'?gt:0,'sea');c.restore()}   // the living wave of the game (32-boss-rust-king.js)
/* faisceau qui balaie : cône fin d'abord (télégraphe), puis plein */
function faisceau(c,src,tx,full,al){if(al<=0)return;const [ox,oy]=src,w=full?52:7;c.save();c.globalAlpha=cl(al);c.globalCompositeOperation='screen';c.fillStyle=full?'rgba(150,244,255,.34)':'rgba(150,244,255,.28)';c.beginPath();c.moveTo(ox,oy-(full?8:2));c.lineTo(tx-w,G+4);c.lineTo(tx+w,G+4);c.lineTo(ox,oy+(full?8:2));c.fill();
  if(full){c.fillStyle='rgba(236,255,255,.8)';c.beginPath();c.moveTo(ox,oy-3);c.lineTo(tx-17,G+4);c.lineTo(tx+17,G+4);c.lineTo(ox,oy+3);c.fill();gl(c,tx,G,70,'220,252,255',.8)}c.restore();gl(c,ox,oy,42,'200,250,255',.8*al)}
function impactBoss(c,t,t0,p,col='#fff3c4'){const u=(t-t0)/.55;if(u<=0||u>=1)return;gl(c,p[0],p[1],150*(.4+u),OR,1-u);sparks(c,p[0],p[1],u,22,130,col,9);ring(c,p[0],p[1],20+130*eo(u),14+90*eo(u),`rgba(${OR},${1-u})`,5*(1-u)+1)}
const key=(t,K_)=>{if(t<=K_[0][0])return K_[0][1];for(let i=1;i<K_.length;i++)if(t<K_[i][0]){const[a,v]=K_[i-1],[b,w]=K_[i];return lp(v,w,eio((t-a)/(b-a)))}return K_[K_.length-1][1]};
/* pose d'un geste : anticipation (recul), frappe, dépassement, retour */
const geste=(t,h,amp,antic=.55)=>key(t,[[h-antic-.35,0],[h-.18,-amp*.45],[h,amp],[h+.12,amp*1.12],[h+.55,0]]);
/* mécanique : le mouvement attend, part d'un coup, dépasse un peu, claque et s'arrête (boucle de 4,8 s) */
const meca=(t,pas)=>{const u=((t%4.8)+4.8)%4.8;let v=pas[pas.length-1][1];for(const[h,w]of pas){if(u<h)break;const k=(u-h)/.14;if(k<1){v=lp(v,w,ei(k));break}const r=u-h-.14,d=w-v;v=w+(r<.3?Math.sin(r*42)*d*.14*(1-r/.3):0)}return v};
const rouille=(c,x,y,k)=>{if(k<=0||k>=1)return;for(let i=0;i<16;i++){dot(c,x+((i*47)%180-90),y+k*k*(120+(i*31)%140),1.5+(i%3),`rgba(196,112,70,${1-k})`)}};
/* >>> retouches du 28/11 : outils, plaques symétriques, lampes qui pivotent, tentacules */
const rot=(r,x,y)=>[x*Math.cos(r)-y*Math.sin(r),x*Math.sin(r)+y*Math.cos(r)];
const aimR=(x,y,bx,by=G)=>Math.atan2(-(bx-x),by-y);
const OC=a=>`rgba(${OR},${cl(a)})`;
const FEN=[[-46,-40,15],[4,-48,17],[48,-42,13],[-34,-128,14],[16,-134,15],[-18,-210,13],[24,-206,10]];
function fen(c,a){if(a<=0)return;c.save();c.globalAlpha*=a;for(const[x,y,h]of FEN){gl(c,TX+x,G+y,26,'111,240,255',.5);c.fillStyle='#a9fbff';c.beginPath();c.moveTo(TX+x-4,G+y+h/2);c.lineTo(TX+x-4,G+y-h/3);c.quadraticCurveTo(TX+x,G+y-h*.8,TX+x+4,G+y-h/3);c.lineTo(TX+x+4,G+y+h/2);c.fill()}c.restore()}
const bouche=q=>{const[dx,dy]=rot(q.r,0,27*q.sy);return[q.x+dx,q.y+dy]};
function oeil(c,q,al){const[x,y]=bouche(q);gl(c,x,y,40,'190,250,255',.85*al);c.save();c.translate(x,y);c.rotate(q.r);c.fillStyle=`rgba(228,254,255,${al})`;c.beginPath();c.ellipse(0,0,15*q.sx,6*q.sy,0,0,TAU);c.fill();c.restore()}
/* pose des deux lampes à l'instant t : s.cast = balayages, s.vise = tirs d'éclair */
const D2R=Math.PI/180;
function lampes(t,s,base){let th=0,vise=[null,null];const phi=[-90,90];
  const add=(i,k,al,bx,by,aim)=>{if(k<=0)return;th=lp(th,al-phi[i],k);vise[i]={k:aim,bx,by}};
  for(const B of s.cast||[]){const pre=B.pre??.7,k=eio(S01(t,B.ts-pre-.2,pre*.8))*(1-eio(S01(t,B.ts+B.D,.55))),u=S01(t,B.ts,B.D);
    add(B.side,k,lp(B.dir<0?66:-72,B.dir<0?-72:66,u),lp(B.dir<0?940:-20,B.dir<0?-20:940,u),G,k)}
  for(const V of s.vise||[]){const k=eio(S01(t,(V.a??V.h-.95),.45))*(1-eio(S01(t,V.h+.2,.4)));add(V.side,k,-52,IMP.x,IMP.y,k)}
  const out=['epL','epR'].map((n,i)=>{const o={...base[n]},al=(th+phi[i])*D2R,z=Math.cos(al),R_=Math.abs(base.epL.x-TX),f=1+.2*z;
    o.x=TX+R_*Math.sin(al);o.y=base[n].y+16*z;o.sx*=f;o.sy*=f;o.r=-Math.abs(base[n].r)*Math.sin(al);o.z=z;o.al=al;
    if(vise[i])o.r=lp(o.r,aimR(o.x,o.y,vise[i].bx,vise[i].by),eio(vise[i].k));return o});
  out.th=th*D2R;return out}
/* le plateau tournant, les montants de la cage et les rivets de la cloche : tout glisse ensemble */
function tourne(c,th){const yc=G-286;
  c.save();for(let k=0;k<6;k++){const a=th+k*Math.PI/3,z=Math.cos(a);if(z<=.05)continue;const x=TX+38*Math.sin(a);ln(c,[[x,yc-36],[x,yc+34]],'#120a0c',3+4*z);ln(c,[[x-1,yc-36],[x-1,yc+34]],'rgba(232,150,92,.6)',1+z)}
  for(let k=0;k<10;k++){const a=th+k*TAU/10,z=Math.cos(a);if(z<=0)continue;const x=TX+34*Math.sin(a);dot(c,x,G-348+7*z,1.5+2.4*z,'#120a0c');dot(c,x,G-348+7*z,.8+1.6*z,'#c98a66')}
  const y=G-246;c.fillStyle='#120a0c';c.beginPath();c.ellipse(TX,y,58,11,0,0,TAU);c.fill();c.fillStyle='#4e2d24';c.beginPath();c.ellipse(TX,y-3,55,9,0,0,TAU);c.fill();
  for(let k=0;k<14;k++){const a=th+k*TAU/14,z=Math.cos(a);if(z<=0)continue;const x=TX+55*Math.sin(a),w=3+6*z;c.fillStyle='#7c4c38';c.fillRect(x-w/2,y-2+7*z,w,8);ln(c,[[x-w/2,y-2+7*z],[x+w/2,y-2+7*z]],'rgba(255,196,146,.8)',1.2)}
  c.restore()}
const TOURS=[{y:G-96,w:104,d:1,e:19},{y:G-168,w:86,d:-1,e:17},{y:G-232,w:68,d:1,e:15}];
const wrapPts=(W_,t,i)=>{const{y,w,d}=W_,o=Math.sin(t*1.3+i*2)*2;return[[TX+d*(w+6),y-20],[TX+d*w*.45,y+22+o],[TX-d*w*.45,y+30-o],[TX-d*(w+14),y-4+o]]};
/* tentacule en chair : mêmes teintes que le manteau de la méduse, volume, ventouses, lisière */
function chair(c,p,w,fin=.1,al=1,tour=false){const[p0,p1,p2,p3]=p,f=u=>{const v=1-u;return[0,1].map(k=>v*v*v*p0[k]+3*v*v*u*p1[k]+3*v*u*u*p2[k]+u*u*u*p3[k])};
  const n=30,P=[];for(let i=0;i<=n;i++){const u=i/n,q=f(u),a=f(Math.min(1,u+.015)),b=f(Math.max(0,u-.015)),l=Math.hypot(a[0]-b[0],a[1]-b[1])||1;let nx=-(a[1]-b[1])/l,ny=(a[0]-b[0])/l;if(ny<0){nx=-nx;ny=-ny}P.push({q,nx,ny,e:w*lp(1,fin,u*u)/2})}
  const bord=k=>P.map(o=>[o.q[0]+o.nx*o.e*k,o.q[1]+o.ny*o.e*k]),chemin_=(A_,B_)=>{c.beginPath();c.moveTo(...A_[0]);A_.forEach(q=>c.lineTo(...q));B_.slice().reverse().forEach(q=>c.lineTo(...q));c.closePath()};
  c.save();c.globalAlpha*=al;c.lineCap='round';c.lineJoin='round';
  chemin_(bord(-1),bord(1));c.fillStyle='#0d5666';c.fill();c.strokeStyle='#010a10';c.lineWidth=3;c.stroke();
  chemin_(bord(.15),bord(1));c.fillStyle='#05303c';c.fill();
  ln(c,bord(-.55),'rgba(120,226,222,.45)',w*.2);ln(c,bord(-.93),'rgba(196,255,242,.9)',1.4);
  for(let i=2;i<n-1;i+=2){const o=P[i],r=o.e*.3;if(r<1)continue;const x=o.q[0]+o.nx*o.e*.55,y=o.q[1]+o.ny*o.e*.55;c.fillStyle='#8fdfda';c.beginPath();c.ellipse(x,y,r,r*.8,Math.atan2(-o.nx,o.ny),0,TAU);c.fill();dot(c,x,y,r*.42,'#0a3a46')}
  if(tour)for(const o of[P[0],P[n]]){const g=c.createRadialGradient(o.q[0],o.q[1],0,o.q[0],o.q[1],w*1.5);g.addColorStop(0,'rgba(1,8,12,.9)');g.addColorStop(1,'rgba(1,8,12,0)');c.fillStyle=g;c.beginPath();c.ellipse(o.q[0],o.q[1],w*1.5,w*.9,0,0,TAU);c.save();chemin_(bord(-1),bord(1));c.clip();c.fillRect(o.q[0]-w*2,o.q[1]-w*2,w*4,w*4);c.restore()}
  c.restore()}
function brin(c,p,e,al=1){c.save();c.globalAlpha=.55*al;c.strokeStyle='rgba(0,4,8,.9)';c.lineWidth=e*.9;c.lineCap='round';c.beginPath();c.moveTo(p[0][0],p[0][1]+9);c.bezierCurveTo(p[1][0],p[1][1]+9,p[2][0],p[2][1]+9,p[3][0],p[3][1]+9);c.stroke();c.restore();chair(c,p,e*1.15,.8,al,true)}
function racines(c,t){for(const d of[-1,1]){chair(c,[[TX+d*18,G-262],[TX+d*96,G-250],[TX+d*70,G-190],[TX+d*92,G-168]],13,.9);chair(c,[[TX+d*92,G-168],[TX+d*128,G-140],[TX+d*96,G-110],[TX+d*108,G-96]],15,.9);chair(c,[[TX+d*104,G-96],[TX+d*146,G-58],[TX+d*122,G-14],[TX+d*182,G+5]],18,.25)}}
/* >>> A18 : ciel, mer, horizon, sol et bâton (calques fixes pré-calculés une fois) */
const AV=32;
const mk=()=>{const e=nouvCalque();e.width=1600;e.height=900;return e};
const img=(c,e)=>c.drawImage(e,0,0,W,H);
const BG2=mk();
(function(){let c=BG2.getContext('2d');c.scale(5/3,5/3);const r=rnd(22);
 /* la brèche tient le rôle de la lune : grande source froide derrière la place du boss */
 c.fillStyle=lg(c,0,0,0,G,[[0,'#04141c'],[.45,'#0d4750'],[.8,'#3d9a94'],[1,'#a6e3cc']]);c.fillRect(0,0,W,H);
 glow(c,668,214,330,'190,255,228',.75);
 for(let i=0;i<7;i++){const x=500+i*58+r()*26;c.fillStyle=`rgba(200,255,232,${.05+r()*.08})`;c.beginPath();c.moveTo(x,0);c.lineTo(x+16+r()*20,0);c.lineTo(x-70+r()*30,G);c.lineTo(x-130,G);c.fill()}
 /* au loin, sous l'eau : des mâts engloutis (le Phare de pierre est dessiné par phare(), plus bas) */
 c.strokeStyle='rgba(12,62,70,.6)';c.lineWidth=5;c.lineCap='round';[[566,424,548,200],[534,244,584,230],[886,424,912,240],[886,292,936,282]].forEach(a=>{c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(a[2],a[3]);c.stroke()});
 ridge(c,372,20,8,'#1c6264');ridge(c,402,14,13,'#12464b');
 for(let i=0;i<150;i++){c.fillStyle=`rgba(210,255,236,${.1+r()*.4})`;c.beginPath();c.arc(420+r()*520,40+r()*350,.5+r()*1.3,0,TAU);c.fill()}
})();
const BR2=mk();
(function(){let c=BR2.getContext('2d');c.scale(5/3,5/3);const r=rnd(17);
 c.fillStyle=lg(c,0,G,0,H,[[0,'#27363a'],[.35,'#121b20'],[1,'#05090d']]);c.fillRect(0,G,W,H-G);
 /* reflet de la brèche dans l'eau de cale */
 c.save();c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=G+4+r()*r()*(H-G),x=668+(r()-.5)*(300+(y-G)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-G)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}c.restore();
 /* planches */
 c.strokeStyle='rgba(2,4,8,.7)';c.lineWidth=2;for(let x=-480;x<W+480;x+=74){c.beginPath();c.moveTo(W/2+(x-W/2)*.62,G+10);c.lineTo(x,H);c.stroke()}
 c.fillStyle='#04080c';c.fill(S('M0 540V462L58 484L74 456L96 498L190 512L214 540ZM960 540V448L918 478L902 452L884 506L792 522L772 540Z'));
})();
/* halo : sprite hors écran (dégradé alpha 1→0 à la taille exacte), recréé seulement si la taille ou la couleur change ; dessiné par drawImage avec l'opacité du halo */
const HALOS=new Map();
function haloSprite(rgb,rx,ry){const k=rgb+'|'+rx+'|'+ry;let e=HALOS.get(k);if(e)return e;if(HALOS.size>64)HALOS.clear();
 e=nouvCalque();e.width=Math.max(1,Math.ceil(rx*2*K));e.height=Math.max(1,Math.ceil(ry*2*K));const x=e.getContext('2d');x.setTransform(e.width/2,0,0,e.height/2,e.width/2,e.height/2);
 const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${rgb},1)`);g.addColorStop(1,`rgba(${rgb},0)`);x.fillStyle=g;x.beginPath();x.arc(0,0,1,0,TAU);x.fill();HALOS.set(k,e);return e}
function halo(c,x,y,rx,ry,rgb,a){if(a<=0)return;c.save();c.globalAlpha*=a;c.drawImage(haloSprite(rgb,rx,ry),x-rx,y-ry,rx*2,ry*2);c.restore()}
/* halo de taille animée (écume) : un seul sprite unité par couleur, mis à l'échelle au dessin */
const HALOU=new Map();
function haloU(c,x,y,rx,ry,rgb,a){if(a<=0)return;let e=HALOU.get(rgb);if(!e){e=nouvCalque();e.width=e.height=128;const g=e.getContext('2d');g.setTransform(64,0,0,64,64,64);const d=g.createRadialGradient(0,0,0,0,0,1);d.addColorStop(0,`rgba(${rgb},1)`);d.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=d;g.beginPath();g.arc(0,0,1,0,TAU);g.fill();HALOU.set(rgb,e)}
 c.save();c.globalAlpha*=a;c.drawImage(e,x-rx,y-ry,rx*2,ry*2);c.restore()}
const BATON=mk();{const x=BATON.getContext('2d');x.scale(K,K);x.lineCap='round';
 const tr=(d,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.stroke(new Path2D(d))};
 tr(`M902 ${G+4}L878 ${G-86}`,'#17101e',4);tr(`M904 ${G+2}L880 ${G-86}`,'rgba(176,244,220,.6)',1.1);x.strokeStyle='#6a4a32';x.lineWidth=2.4;x.beginPath();x.arc(877,G-92,6,0,TAU);x.stroke();
 tr(`M878.5 ${G-84}Q866 ${G-92} 863 ${G-81}`,'#8a6236',2.4);tr(`M863 ${G-81}V${G-77}`,'#c79a55',1.4);
 x.translate(863,G-77);x.rotate(.1);const g=x.createLinearGradient(-7,0,7,0);g.addColorStop(0,'#e6cf98');g.addColorStop(.45,'#b89050');g.addColorStop(1,'#5e4428');
 x.fillStyle=g;x.fill(new Path2D('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));tr('M-7.5 12H7.5','#4a3020',1.2)}
function merFond(c){const Y=382,g=c.createLinearGradient(0,Y,0,G+4);g.addColorStop(0,'#6fbcae');g.addColorStop(.2,'#256a6e');g.addColorStop(1,'#0a2c36');c.fillStyle=g;c.fillRect(-20,Y,W+40,G+4-Y);
 c.fillStyle='rgba(200,255,232,.5)';c.fillRect(-20,Y,W+40,1)}
const VAGUES=(()=>{const Y=382,r=rnd(63),o=[];for(let i=0;i<190;i++){const d=r(),y=Y+3+d*d*(G-Y-4),l=6+d*34,v=(3+d*14)*(i%2?1:-1),x0=r()*1040,reflet=i<70,rr=reflet?r():0;o.push({i,d,y,l,v,x0,reflet,rr})}return o})();
function merVagues(c,t){c.lineCap='round';
 for(const w of VAGUES){const{i,d,y,l,v,reflet}=w,xx=reflet?668+(w.rr-.5)*(60+d*260)+Math.sin(t*1.7+i)*5:(((w.x0+v*t)%1040)+1040)%1040-40;
  c.strokeStyle=reflet?`rgba(206,255,234,${.3+.35*Math.abs(Math.sin(t*1.9+i))})`:`rgba(150,222,208,${.12+d*.2})`;c.lineWidth=.8+d*1.3;c.beginPath();c.moveTo(xx,y);c.quadraticCurveTo(xx+l/2,y-1.5-d*2*Math.sin(t*2+i),xx+l,y);c.stroke()}}
const calqueFixe=fn=>{const e=mk(),x=e.getContext('2d');x.setTransform(K,0,0,K,0,0);fn(x);return e};
/* >>> A19 : le décor complet (lune, restes de la coque, récifs, épaves, nuages, brume, écume, Phare de pierre). Dessins repris tels quels de la maquette. */
/* le Phare de pierre : UNE seule fonction de dessin (maquette A19, const PHARE), partagée par les fonds de combat et le décor de fin */
function phare(x,o={}){const r=rnd(12);
  const fut='M-70 0L-46 -250L46 -250L70 0Z';
  pc(x,fut,lg(x,-70,0,70,0,[[0,'#33464a'],[.45,'#223238'],[1,'#0e181e']]),[['M-70 0L-46 -250L-26 -250L-40 0Z','rgba(150,210,196,.16)'],['M20 -250L46 -250L70 0L34 0Z','rgba(0,4,10,.45)']],10);
  x.save();x.clip(P(fut));for(let yy=-240,row=0;yy<0;yy+=17,row++){for(let xx=-80+(row%2)*14;xx<80;xx+=28){x.fillStyle=`rgba(${r()<.5?'130,170,160':'0,6,12'},${.07+r()*.16})`;x.fillRect(xx+1,yy+1,25,15)}}x.restore();
  [[-8,-196],[4,-128]].forEach(([a,b])=>{pc(x,`M${a} ${b+24}V${b+8}Q${a+7} ${b-4} ${a+14} ${b+8}V${b+24}Z`,'#05090d',[],5)});
  /* galerie */
  pc(x,'M-62 -250H62L54 -236H-54Z','#2a3b40',[['M-62 -250H62V-245H-62Z','rgba(180,230,214,.3)']],8);
  for(let a=-58;a<=58;a+=14.5)tr(x,`M${a} -250V-266`,'#182428',2.6);tr(x,'M-60 -266H-20M6 -266H60','#2a3b40',3);
  /* le beffroi du sommet : quatre piles, un joug, et rien dessous */
  pc(x,'M-38 -250V-330H-26V-250ZM26 -250V-330H38V-250Z','#26373c',[['M-38 -250V-330H-33V-250Z','rgba(160,220,204,.28)']],8);
  pc(x,'M-30 -318H30V-306H-30Z','#3a2c26',[['M-30 -318H30V-315H-30Z','rgba(255,200,150,.2)']],5);
  tr(x,'M-14 -306v8M14 -306v5','#120a0c',6);chaine(x,[[-14,-298],[-16,-290],[-13,-284],[-15,-276]],3,4,'#6e4636','#e2a07a');
  tr(x,'M9 -301l5 6 5 -6','#4a2c24',3.4);
  pc(x,'M-48 -330Q-24 -340 -8 -382L0 -396L8 -382Q24 -340 48 -330Z','#16242a',[['M-48 -330Q-24 -340 -8 -382L0 -396L-6 -360Q-14 -336 -30 -330Z','rgba(160,220,204,.2)']],10);
  tr(x,'M0 -396V-412','#2a3b40',2.4);
  /* porte au pied */
  pc(x,'M-20 0V-40Q0 -66 20 -40V0Z','#04080b',[],6);tr(x,'M-24 0V-42Q0 -74 24 -42V0','#41575a',5);
  /* l'épave coincée dans les fondations */
  if(!o.sansEpave){pc(x,'M30 6C60 -10 108 -34 172 -62L166 -38L188 -44C170 -8 130 12 84 18Z','#2a1c1b',[['M30 6C60 -10 108 -34 172 -62L168 -52C110 -26 70 -4 42 8Z','rgba(206,140,100,.25)']],12);
    ['M64 -6Q74 6 70 16','M96 -20Q108 -4 100 14','M130 -38Q142 -18 132 6'].forEach(d=>tr(x,d,'#0c0709',3));tr(x,'M112 -28L136 -150M120 -108L152 -118','#1c1214',6)}}
/* calque du Phare posé en (px,py) à l'échelle s : pied en py, liseré et teinte de la maquette ; mémorisé, créé au plus une fois par pose */
const PHARES={};
/* o (facultatif, intro et outro, maquette A17) : {epave:1} garde l'épave coincée dans les fondations, {rim:'#…'} change la couleur du liseré */
function pharePose(px,py,s,o){o=o||{};const k=px+','+py+','+s+(o.epave?',e':'')+(o.rim?','+o.rim:'');if(PHARES[k])return PHARES[k];
  const brut=calque(x=>{x.translate(px,py);x.scale(s,s);phare(x,{sansEpave:o.epave?0:1})});
  const e=nouvCalque();e.width=1600;e.height=900;const x=e.getContext('2d');
  x.drawImage(brut,0,0);x.globalAlpha=.9;x.drawImage(lisere(brut,-1.8,1.2,o.rim||'#a6e3cc'),0,0);x.globalAlpha=1;
  x.globalCompositeOperation='source-atop';x.setTransform(K,0,0,K,0,0);const g=x.createLinearGradient(0,py-152,0,py);g.addColorStop(0,'rgba(60,130,126,.12)');g.addColorStop(1,'rgba(110,184,170,.36)');x.fillStyle=g;x.fillRect(0,0,W,H);
  return PHARES[k]=e}
const luneD=x=>{const X=700,Y=238,R=150;halo(x,X,Y,330,300,'170,240,220',.3);
 const g=x.createLinearGradient(0,Y-R,0,Y+R);g.addColorStop(0,'rgba(220,250,236,.8)');g.addColorStop(1,'rgba(140,206,192,.42)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,TAU);x.fill();
 x.save();x.beginPath();x.arc(X,Y,R,0,TAU);x.clip();const r=rnd(91);for(let i=0;i<70;i++){x.fillStyle=`rgba(70,140,134,${.06+r()*.14})`;x.beginPath();x.ellipse(X-R+r()*R*2,Y-R+r()*R*2,6+r()*34,2+r()*9,0,0,TAU);x.fill()}x.restore()};
const epavesD=x=>{x.lineCap='round';const mat=(px,h,a,voile)=>{x.save();x.translate(px,392);x.rotate(a);x.strokeStyle='#0b2d34';x.lineWidth=3.4;x.beginPath();x.moveTo(0,0);x.lineTo(0,-h);x.stroke();x.lineWidth=2;[.55,.82].forEach(k=>{x.beginPath();x.moveTo(-h*.2*(1.3-k),-h*k);x.lineTo(h*.2*(1.3-k),-h*k-3);x.stroke()});
   x.lineWidth=.7;x.beginPath();x.moveTo(0,-h);x.lineTo(-h*.34,0);x.moveTo(0,-h);x.lineTo(h*.3,0);x.stroke();if(voile){x.fillStyle='rgba(11,45,52,.85)';x.fill(S(`M1 ${-h*.8}L${h*.17} ${-h*.77}L${h*.1} ${-h*.66}L${h*.15} ${-h*.57}L${h*.05} ${-h*.6}L1 ${-h*.54}Z`))}x.restore()};
 const coque=(px,w,a)=>{x.save();x.translate(px,392);x.rotate(a);x.fillStyle='#0a2830';x.fill(S(`M${-w} -6L${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30L${w*.78} 6L${-w*.7} 8Z`));x.save();x.clip(S(`M${-w} -6L${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30L${w*.78} 6L${-w*.7} 8Z`));const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'rgba(90,150,138,.55)');g.addColorStop(.55,'rgba(40,60,60,.2)');g.addColorStop(1,'rgba(0,10,16,.5)');x.fillStyle=g;x.fillRect(-w,-32,2*w,42);
 x.lineWidth=1;for(let y=-16;y<6;y+=5){x.strokeStyle='rgba(2,14,20,.8)';x.beginPath();x.moveTo(-w,y);x.quadraticCurveTo(0,y+4,w,y-5);x.stroke();x.strokeStyle='rgba(160,230,208,.22)';x.beginPath();x.moveTo(-w,y+1.2);x.quadraticCurveTo(0,y+5.2,w,y-3.8);x.stroke()}x.restore();
 x.strokeStyle='rgba(170,240,218,.6)';x.lineWidth=1.3;x.stroke(S(`M${-w*.8} -22L${-w*.55} -14L${-w*.2} -19L${w*.45} -16L${w} -30`));x.restore()};
 mat(128,128,-.2,1);mat(168,86,-.34);coque(145,62,-.07);mat(420,74,.27,1);coque(432,36,.1)};
const recifsD=x=>{const roc=(px,w,h,seed,col,rim)=>{const r=rnd(seed),Pt=[[px-w,398]];for(let i=1;i<9;i++){const u=i/9;Pt.push([px-w+2*w*u+(r()-.5)*w*.12,398-h*Math.sin(Math.PI*u)*(.55+r()*.75)])}Pt.push([px+w,398]);x.beginPath();Pt.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath();x.fillStyle=col;x.fill();x.save();x.clip();for(let i=1;i<Pt.length-2;i+=2){const [a,b]=Pt[i],[e,f]=Pt[i+1];x.fillStyle='rgba(120,196,176,.2)';x.beginPath();x.moveTo(a,b);x.lineTo((a+e)/2+(r()-.5)*8,(b+f)/2+10);x.lineTo(a-w*.12,398);x.lineTo(a-w*.3,398);x.closePath();x.fill();x.fillStyle='rgba(0,12,18,.35)';x.beginPath();x.moveTo(e,f);x.lineTo(e+w*.22,398);x.lineTo(e-w*.02,398);x.closePath();x.fill()}x.restore();x.beginPath();Pt.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.strokeStyle=rim;x.lineWidth=1.1;x.stroke();for(let i=0;i<w/4;i++){x.fillStyle=`rgba(214,255,244,${.25+r()*.5})`;x.fillRect(px-w*1.1+r()*w*2.2,396+r()*5,3+r()*8,1.2)}};
 roc(40,96,74,3,'#0c3038','rgba(150,225,205,.3)');roc(222,58,34,8,'#11404a','rgba(150,225,205,.22)');roc(470,44,22,12,'#144a52','rgba(150,225,205,.2)');roc(850,62,42,21,'#11404a','rgba(150,225,205,.24)');roc(952,60,86,27,'#0b2b33','rgba(150,225,205,.32)')};
const amarresD=x=>{[[462,5],[912,9]].forEach(([px,s])=>{const r=rnd(s);x.fillStyle='#13303a';x.fill(S(`M${px-46} 462L${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449L${px+48} 462Z`));x.strokeStyle='rgba(176,244,220,.45)';x.lineWidth=1.2;x.stroke(S(`M${px-34} 444L${px-18} 448L${px-6} 430L${px+10} 440L${px+24} 434L${px+36} 449`));
 for(let i=0;i<26;i++){x.fillStyle=`rgba(210,255,240,${.2+r()*.45})`;x.fillRect(px-50+r()*100,459+r()*6,2+r()*5,1.3)}})};
const coqueD=x=>{const membre=(d,bord)=>{const g=x.createLinearGradient(0,150,0,430);g.addColorStop(0,'#1a1a1f');g.addColorStop(1,'#070c11');x.fillStyle=g;x.fill(S(d));x.strokeStyle=bord;x.lineWidth=1.3;x.stroke(S(d))};
 const B='rgba(176,244,220,.42)';
 membre('M-12 430L-12 146L6 132L12 158L22 150C40 236 46 330 40 430Z',B);
 membre('M52 430C60 350 62 286 52 232L64 214L68 234L76 226C92 292 92 360 82 430Z',B);
 membre('M100 430C106 390 108 362 102 340L114 330L118 346C126 372 126 402 122 430Z',B);
 membre('M954 430C940 344 940 252 956 178L962 194L968 168L976 188L976 430Z',B);
 membre('M-12 392L118 408L116 420L-12 410Z','rgba(176,244,220,.25)');membre('M866 416L974 394L974 410L870 428Z','rgba(176,244,220,.25)');
 const cloche=(px,py,s,a)=>{x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);const b=S('M-28 46C-22 36 -22 6 -9 1Q0 -3 9 1C22 6 22 36 28 46Z');const g=x.createLinearGradient(-26,0,26,0);g.addColorStop(0,'#241410');g.addColorStop(.45,'#5a3222');g.addColorStop(1,'#2a1a15');x.translate(0,-24);x.fillStyle=g;x.fill(b);x.strokeStyle='rgba(150,225,205,.5)';x.lineWidth=1.4;x.stroke(b);x.fillStyle='#1a0e0a';x.fillRect(-30,43,60,6);x.restore()};
 cloche(132,414,.8,-1.2);cloche(34,416,.55,.5);cloche(868,418,.6,1.35)};
/* nuages : un seul Path2D par nuage (construit une fois), posé par translation */
const NUAGES=[];for(let i=0;i<7;i++){const r=rnd(60+i),y=56+i*30+r()*14,w=150+r()*190,x0=r()*1500,col=`rgba(3,18,26,${.34+r()*.22})`;NUAGES.push({y,x0,v:4+i,col,p:S(`M0 0Q${w*.25} -16 ${w*.5} -6Q${w*.74} -18 ${w} 0Q${w*.5} 9 0 0Z`)})}
function nuages(c,t){for(const n of NUAGES){c.save();c.translate(((n.x0+t*n.v)%1500)-300,n.y);c.fillStyle=n.col;c.fill(n.p);c.restore()}}
const BRUMES=[];for(let i=0;i<9;i++){const r=rnd(130+i),a=r()*1300,v=7+r()*6;BRUMES.push({a,v,y:380+r()*22,rx:90+r()*120,ry:8+r()*9})}
function brumeVie(c,t){for(const b of BRUMES)halo(c,((b.a+t*b.v)%1300)-170,b.y,b.rx,b.ry,'160,225,208',.2)}
function ecume(c,t){[40,222,470,850,952].forEach((px,i)=>{const k=(t*.45+i*.27)%1;haloU(c,px,398,40+60*k,3+7*Math.sin(Math.PI*k),'214,255,244',.55*Math.sin(Math.PI*k))})}
/* >>> décor ajouté de la phase III (planche docs/planches/c2-p3.html section 6, décision 2026-12-06-contres-decor-c2-p3) : dans l'eau, entre le Veilleur et le boss
   (le plancher reste celui de la cale, comme en phase II), peint comme les pièces des maquettes (pc, plans de lumière, lisérés, touches, bernacles, algues).
   Coque échouée (3 vitres, mât et vergue à 3 lanternes), bouée à cloche devant elle, récif avec la bitte d'amarrage et sa chaîne vers le Phare, épave suspendue,
   traits de brume. Au repos : gris du décor, derrière les personnages ; le plancher en cache le pied. Il ne réagit qu'au contre (or OR) ; les états viennent du jeu
   (o.deco, 42-beacon-da-game.js). Repère du décor (pas de décalage dx ; les sorts sont dessinés en +dx et +AV). */
const COQ={x:418,y:428,a:-.05},RECIF={x:498,y:428,h:58,w:17},BITTE={x:530,y:410},BOUEE={x:346,y:426,s:1.25},EPAVE={x:432,top:-40,y:206},BOSS_D=[700,190];
const cq=(lx,ly)=>[COQ.x+lx*Math.cos(COQ.a)-ly*Math.sin(COQ.a),COQ.y+lx*Math.sin(COQ.a)+ly*Math.cos(COQ.a)];
const VITRES=[[-30,-16],[-4,-19],[22,-22]].map(([x,y])=>cq(x,y));                       // centres des trois vitres
const MAT0=cq(40,-30),MAT1=cq(54,-134),VERG=[cq(52,-122),cq(-54,-100)];                // mât et vergue de la coque
const LANTERNES=[-40,-8,24].map(lx=>{const u=(lx+54)/106,y=lp(VERG[1][1],VERG[0][1],u),x=lp(VERG[1][0],VERG[0][0],u);return[x,y+22,y]});   // [x, y du corps, y du crochet], de gauche à droite
const GRIS='#13303a',BOIS='#173a40',ALG='rgba(84,160,142,.42)',RIMD='rgba(184,242,220,.7)';
const BRUME=[[290,338,120],[400,326,150],[520,342,110],[330,364,140],[470,372,160],[610,356,90],[380,392,130]];   // traits de brume : x, y, longueur
const recifD=()=>{const {x,y,h,w}=RECIF;return`M${x-w} ${y}L${x-w*.6} ${y-h*.42}L${x-w*.25} ${y-h*.6}L${x+w*.05} ${y-h}L${x+w*.38} ${y-h*.56}L${x+w*.7} ${y-h*.38}L${x+w} ${y}Z`};
const vitreD=([x,y])=>{const c=Math.cos(COQ.a),s=Math.sin(COQ.a),p=(a,b)=>[x+a*c-b*s,y+a*s+b*c];return`M${p(-6,-4.5)}L${p(6,-4.5)}L${p(6,4.5)}L${p(-6,4.5)}Z`};
const lanterneD=([x,y],k=2.2)=>`M${x-2.6*k} ${y-3.4*k}L${x+2.6*k} ${y-3.4*k}L${x+3.2*k} ${y+3*k}L${x-3.2*k} ${y+3*k}Z`;
/* les sprites, peints une fois (piece : touches et lisérés des maquettes) */
let SPR=null;const spr=()=>SPR||(SPR={
  coque:piece(x=>{x.save();x.translate(COQ.x,COQ.y);x.rotate(COQ.a);
    pc(x,'M-74 -2L-62 -28L-34 -24L-8 -30L24 -28L70 -42L62 8Q0 18 -66 10Z',lg(x,-74,0,70,0,[[0,'#2c4a4c'],[.5,BOIS],[1,'#0a1c22']]),[['M-74 -2L-62 -28L-34 -24L-40 -16L-60 -18L-66 6Z','rgba(150,220,200,.22)'],['M24 -28L70 -42L62 8L30 12Z','rgba(0,4,10,.45)']],9);
    for(let y=-18;y<8;y+=6)tr(x,`M-70 ${y}Q0 ${y+5} 66 ${y-6}`,'rgba(2,12,18,.8)',1.3);tr(x,'M-62 -28L-34 -24L-8 -30L24 -28L70 -42','rgba(190,245,225,.6)',1.4);
    berniques(x,-30,2,60,10,9,71);coul(x,[[-50,-20,16,3,ALG],[10,-24,18,3,ALG],[44,-30,20,3,ALG]]);x.restore();
    tr(x,`M${MAT0}L${MAT1}`,'#08181d',5);tr(x,`M${MAT0[0]-1.5} ${MAT0[1]}L${MAT1[0]-1.5} ${MAT1[1]}`,'rgba(150,215,200,.45)',1.2);tr(x,`M${VERG[0]}L${VERG[1]}`,'#08181d',4);tr(x,`M${MAT1}L${VERG[1]}`,'rgba(150,215,200,.35)',.8);
    for(const v of VITRES)pc(x,vitreD(v),'#02090c',[],3);for(const v of VITRES)tr(x,vitreD(v),'rgba(170,240,218,.5)',1.1);
    for(const l of LANTERNES){tr(x,`M${l[0]} ${l[2]}L${l[0]} ${l[1]-11}`,'rgba(150,210,196,.6)',1.2);pc(x,lanterneD(l),'#0a1a20',[[lanterneD([l[0]-2,l[1]],1.6),'rgba(150,220,200,.18)']],4);tr(x,lanterneD(l),'rgba(184,242,220,.55)',1);
      x.fillStyle=GRIS;x.fillRect(l[0]-8,l[1]+6.6,16,3.4);x.fillRect(l[0]-4.4,l[1]-11,8.8,3.4)}},COQ.x,COQ.y-60,180,170),
  recif:piece(x=>{const {x:rx,y,h,w}=RECIF;pc(x,recifD(),lg(x,rx-w,y-h,rx+w,y,[[0,'#2f7a80'],[.45,'#123c44'],[1,'#071a20']]),[[`M${rx-w} ${y}L${rx-w*.6} ${y-h*.42}L${rx-w*.25} ${y-h*.6}L${rx+w*.05} ${y-h}L${rx-w*.1} ${y}Z`,'rgba(170,240,220,.2)']],8);
    /* l'épaule plate du récif, où la bitte est scellée */
    pc(x,`M${rx+6} ${y}L${rx+14} ${y-16}L${BITTE.x-20} ${BITTE.y+2}L${BITTE.x+22} ${BITTE.y+1}L${BITTE.x+30} ${y-8}L${BITTE.x+36} ${y}Z`,lg(x,rx,y-20,BITTE.x+36,y,[[0,'#1d5258'],[1,'#071a20']]),[[`M${rx+14} ${y-16}L${BITTE.x-20} ${BITTE.y+2}L${BITTE.x+22} ${BITTE.y+1}L${BITTE.x+20} ${BITTE.y+5}L${rx+18} ${y-12}Z`,'rgba(170,240,220,.22)']],8);
    berniques(x,rx+30,y-6,40,8,7,83);coul(x,[[rx-6,y-30,18,3,ALG],[rx+40,y-12,10,3,ALG]])},RECIF.x+20,RECIF.y-40,120,110),
  bitte:piece(x=>{pc(x,'M-9 0V-19H9V0Z',lg(x,-9,0,9,0,[[0,'#8a5234'],[.5,'#5a3424'],[1,'#22120e']]),[['M-9 0V-19H-4V0Z','rgba(255,200,150,.3)']],5);
    pc(x,'M-13 -17Q-13 -24 -8 -24H8Q13 -24 13 -17Z','#6a3a26',[['M-13 -17Q-13 -24 -8 -24H-2V-17Z','rgba(255,200,150,.32)']],5);x.fillStyle='#2a1610';x.fillRect(-9,-11,18,2.5);x.fillStyle='rgba(255,200,150,.3)';x.fillRect(-9,-11,5,1)},0,-12,40,40),
  flotteur:piece(x=>{pc(x,'M-22 10L-18 0H18L22 10Z',lg(x,-22,0,22,0,[[0,'#2c4a4c'],[1,'#0a1c22']]),[['M-22 10L-18 0H-10L-14 10Z','rgba(170,240,220,.22)']],5);x.fillStyle='#5a3424';x.fillRect(-19,3,38,4);x.fillStyle='rgba(255,190,140,.25)';x.fillRect(-19,3,10,1.2);
    tr(x,'M-18 0L0 -30L18 0M-9 -15H9','#0b2329',3);tr(x,'M-18 0L0 -30L18 0M-9 -15H9','rgba(184,242,220,.6)',1.1)},0,-10,60,56),
  cloche:piece(x=>{tr(x,'M0 0V6','#0b2329',1.6);pc(x,'M-6 20Q-6 8 0 6Q6 8 6 20Z',lg(x,-6,0,6,0,[[0,'#241410'],[.45,'#6a3a26'],[1,'#2a1a15']]),[['M-6 20Q-6 8 0 6L-2 20Z','rgba(255,190,140,.25)']],3);x.fillStyle='#1a0e0a';x.fillRect(-7,19,14,2);x.fillStyle='#8a6a4a';x.beginPath();x.arc(0,22.5,1.8,0,TAU);x.fill()},0,0,30,56),
  epave:piece(x=>{pc(x,'M-40 -10L-30 -14L-6 -11L22 -13L40 -18L33 8Q2 15 -31 9Z',lg(x,-40,0,40,0,[[0,'#2c4a4c'],[.5,BOIS],[1,'#0a1c22']]),[['M-40 -10L-30 -14L-24 -6L-30 9Z','rgba(150,220,200,.22)'],['M22 -13L40 -18L33 8L20 11Z','rgba(0,4,10,.45)']],7);
    for(let y=-6;y<10;y+=5)tr(x,`M-38 ${y}Q0 ${y+4} 38 ${y-5}`,'rgba(2,12,18,.8)',1);tr(x,'M-40 -10L-30 -14L-6 -11L22 -13L40 -18','rgba(190,245,225,.6)',1.2);
    for(const vx of[-20,-5,10])pc(x,`M${vx} -7h8v6h-${8}Z`,'#02090c',[],2);berniques(x,-6,5,40,6,6,93);coul(x,[[-24,-4,14,2.4,ALG],[16,-6,16,2.4,ALG]])},0,0,100,50)});
/* la bouée à cloche (planche redessinée : basse et trapue, bande brun-rouille, cage en pyramide ouverte ; seule la cloche bouge, aucune lueur) :
   cl = balancement de la cloche (annonce, impact), or = 0..1 (contre : cloche droite, traits dorés), echo = s depuis le coup (arcs dorés vers le Phare) */
function bouee(c,t,q){const B=BOUEE,a=q.or||0,s=B.s,Sp=spr();
  ring(c,B.x,B.y+10*s,32*s,4*s,'rgba(214,255,244,.35)',1.4);ring(c,B.x,B.y+10*s,(40+6*Math.sin(t*1.6))*s,5*s,'rgba(214,255,244,.15)',1);
  mettre(c,Sp.flotteur,{x:B.x,y:B.y-10*s,s});mettre(c,Sp.cloche,{x:B.x,y:B.y-30*s,s,r:q.cl||0});
  if(a>0){const st=`rgba(${OR},${.6+.4*a})`;c.save();c.translate(B.x,B.y);c.scale(s,s);ln(c,[[-18,0],[0,-30],[18,0]],st,2);ln(c,[[-9,-15],[9,-15]],st,1.6);c.strokeStyle=st;c.lineWidth=1.6;c.stroke(S('M-22 10L-18 0H18L22 10Z'));c.stroke(S('M-6 -10Q-6 -22 0 -24Q6 -22 6 -10Z'));c.restore()}
  /* l'écho : trois arcs dorés, de plus en plus larges, remontent vers le Phare */
  if(q.echo!=null)for(let i=0;i<3;i++){const u=cl((q.echo-i*.16)/.9);if(u<=0||u>=1)continue;const x=lp(B.x+24,BOSS_D[0]-60,eo(u)),y=lp(B.y-34,BOSS_D[1]+90,eo(u)),ry=(16+i*10)*(1+1.4*u);
    c.lineCap='round';c.strokeStyle=`rgba(${OR},${.3*(1-u)})`;c.lineWidth=(2+i*1.5)*3;c.beginPath();c.ellipse(x,y,ry*.4,ry,0,-Math.PI*.45,Math.PI*.45);c.stroke();
    c.strokeStyle=`rgba(${OR},${(1-i*.15)*(1-u*.7)})`;c.lineWidth=2+i*1.5;c.stroke()}}
/* la bitte d'amarrage (sur le récif) et sa chaîne vers le Phare : sag = mou (px), tr = tremblement, vib = vibration de la bitte, pend = 0..1 (chaîne cassée qui pend dans l'eau),
   or = 0..1 (contre), etin = 0..1 (impact : étincelles), file = 0..1 (contre : l'or court sur la chaîne depuis le Phare), lien = 0..1 (le maillon doré qui saute), fin = bout côté Phare */
function bitte(c,t,q){const B=BITTE,a=q.or||0,vx=q.vib?Math.sin(t*90)*2*q.vib:0,E=q.fin||[604,402],A=[B.x+vx+6,B.y-18];
  const sag=q.sag??12,tr_=q.tr?Math.sin(t*60)*q.tr:0,pd=q.pend||0;
  const A2=pd>0?[lp(A[0],A[0]+16,pd),lp(A[1],B.y+22,pd)]:A;   // cassée : le bout côté bitte tombe dans l'eau
  const P=[A2,[lp(A2[0],E[0],.33),lp(A2[1],E[1],.33)+sag+tr_+pd*10],[lp(A2[0],E[0],.66),lp(A2[1],E[1],.66)+sag*.9-tr_+pd*6],E];
  chaine(c,P,Math.max(6,Math.round(Math.hypot(E[0]-A2[0],E[1]-A2[1])/9)),5,'#6a3a26','rgba(255,200,150,.6)');
  if(q.file>0){const pts=[];for(let i=0;i<=20;i++){const u=1-q.file*i/20,v=1-u;pts.push([0,1].map(k=>v*v*v*P[0][k]+3*v*v*u*P[1][k]+3*v*u*u*P[2][k]+u*u*u*P[3][k]))}
    const al=q.lien>0?1-q.lien:1;ln(c,pts,`rgba(${OR},${.3*al})`,12);ln(c,pts,`rgba(${OR},${al})`,4);gl(c,...pts[20],30,OR,.8*al)}
  mettre(c,spr().bitte,{x:B.x+vx,y:B.y-12,s:1.5});
  if(a>0){c.save();c.translate(B.x+vx,B.y);c.scale(1.5,1.5);c.strokeStyle=`rgba(${OR},${.6+.4*a})`;c.lineWidth=1.4;c.stroke(S('M-9 0V-19H9V0Z'));c.stroke(S('M-13 -17Q-13 -24 -8 -24H8Q13 -24 13 -17Z'));c.restore();
    c.strokeStyle=`rgba(${OR},${q.vib})`;c.lineWidth=2;for(const s of[-1,1]){c.beginPath();c.moveTo(B.x+s*20,B.y-24);c.lineTo(B.x+s*27,B.y-18);c.moveTo(B.x+s*21,B.y-10);c.lineTo(B.x+s*30,B.y-10);c.stroke()}}
  if(q.etin>0&&q.etin<1)sparks(c,A[0]+4,A[1]+2,q.etin,10,30,'#ffe2b0',3);
  if(q.lien>0&&q.lien<1){const u=q.lien;gl(c,A[0]+6,A[1]-10*u,40,OR,.9*(1-u));c.strokeStyle=`rgba(${OR},${1-u})`;c.lineWidth=2.6;c.beginPath();c.ellipse(A[0]+6+10*u,A[1]-22*eo(u),6,4,.5+u*3,0,TAU);c.stroke();sparks(c,A[0]+6,A[1],u,14,44,'#fff3c4',5)}}
/* l'épave suspendue : th = angle du balancement (rad), coupe = 0..1 (le trait doré qui coupe le câble, qui claque), trait = 0..1 (le trait doré qui part du boss vers le câble) */
const CUT_Y=()=>EPAVE.top+(EPAVE.y-EPAVE.top)*.5;
function epaveS(c,t,q){const P=EPAVE,th=(q.th||0)+Math.sin(t*.7)*.008,L=P.y-P.top,cp=q.coupe||0,y0=CUT_Y();
  if(q.trait>0&&q.trait<1.3){const k=q.trait,m=[(BOSS_D[0]+P.x)/2,y0-110],pts=[];for(let i=0;i<=16;i++)pts.push(bez(BOSS_D,m,[P.x,y0],lp(cl(k-.35),cl(k),i/16)));const al=1-S01(k,1,.3);ln(c,pts,`rgba(${OR},${.3*al})`,14);ln(c,pts,`rgba(${OR},${al})`,5);ln(c,pts,`rgba(255,255,255,${.8*al})`,1.6);gl(c,...pts[16],40,OR,.9*al)}
  c.save();c.translate(P.x,P.top);c.rotate(th);
  const w=cp>0&&cp<1?Math.sin(cp*Math.PI*6)*10*(1-cp):0;   // le câble claque : une onde le parcourt
  c.strokeStyle='#08181d';c.lineWidth=3.4;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w,L*.5,0,L-30);c.stroke();c.strokeStyle='rgba(150,210,196,.5)';c.lineWidth=1.1;c.stroke();
  ln(c,[[-34,L-16],[0,L-30],[32,L-18]],'#08181d',2.4);ln(c,[[-34,L-16],[0,L-30],[32,L-18]],'rgba(150,210,196,.5)',1);
  mettre(c,spr().epave,{x:0,y:L,s:1.4,r:th*1.6});c.restore();
  if(cp>0&&cp<1){const a=1-S01(cp,.35,.65),Z=[[P.x-22,y0-14],[P.x+4,y0-4],[P.x-9,y0+5],[P.x+22,y0+15]];gl(c,P.x,y0,56,OR,.8*a);ln(c,Z,`rgba(${OR},${.3*a})`,9);ln(c,Z,`rgba(${OR},${a})`,3.2);sparks(c,P.x,y0,cp,16,56,'#fff3c4',6)}}
/* la brume : traits clairs au-dessus de l'eau ; au contre de la Tempête de cloches (q.arcs = abscisses des arcs dorés), chaque arc la coupe sur son passage et fait répondre un anneau d'écume sur l'eau */
function brume(c,t,q){const A=q.arcs||[];c.lineCap='round';
  for(const[x0,y,l]of BRUME){const x=x0+Math.sin(t*.25+y)*16,segs=[[x,x+l]];
    for(const a of A){if(a.x==null)continue;for(let i=segs.length-1;i>=0;i--){const[s,e]=segs[i];if(a.x+16>s&&a.x-16<e){segs.splice(i,1,[s,a.x-16],[a.x+16,e])}}}
    c.strokeStyle='rgba(200,240,230,.2)';c.lineWidth=2;for(const[s,e]of segs){if(e-s<4)continue;c.beginPath();c.moveTo(s,y);for(let k=s;k<=e;k+=8)c.lineTo(k,y+Math.sin(k*.08+t)*2);c.stroke()}}
  for(const a of A){if(a.x==null)continue;const u=a.p;c.strokeStyle=`rgba(${OR},${.3*(1-u*.6)})`;c.lineWidth=12;c.beginPath();c.ellipse(a.x,380,24,78,0,-Math.PI*.42,Math.PI*.42);c.stroke();
    c.strokeStyle=`rgba(${OR},${1-u*.6})`;c.lineWidth=4;c.stroke();c.lineWidth=2.4;c.beginPath();c.ellipse(a.x-14,380,20,68,0,-Math.PI*.4,Math.PI*.4);c.stroke()}
  for(const r of q.ecume||[]){const u=r.p;if(u<=0||u>=1)continue;ring(c,r.x,414,20+60*eo(u),3+7*eo(u),`rgba(${OR},${.85*(1-u)})`,2.6*(1-u)+.6)}}
/* les réactions du décor au contre (o.deco du jeu) : vitres, lanternes, bâton, récif */
function decoContre(c,q,sansBaton){
  if(q.recif){const r=q.recif,p=S(recifD());if(r.off>0){c.fillStyle=`rgba(2,8,10,${.9*r.off})`;c.fill(p);c.strokeStyle=`rgba(2,8,10,${r.off})`;c.lineWidth=2;c.stroke(p)}
    if(r.on>0){c.fillStyle=`rgba(${OR},${.35*r.on})`;c.fill(p);c.strokeStyle=`rgba(${OR},${r.on})`;c.lineWidth=2.6;c.stroke(p)}}
  if(q.vitres)q.vitres.forEach((a,i)=>{if(a>0){gl(c,...VITRES[i],30,OR,.8*a);const p=S(vitreD(VITRES[i]));c.fillStyle=`rgba(255,240,190,${a})`;c.fill(p);c.strokeStyle=`rgba(${OR},${a})`;c.lineWidth=1.2;c.stroke(p)}});
  if(q.lant)q.lant.forEach((a,i)=>{if(a>0){const l=LANTERNES[i],p=S(lanterneD(l));gl(c,l[0],l[1],46,OR,.8*a);c.fillStyle=`rgba(255,233,160,${a})`;c.fill(p);c.strokeStyle=`rgba(${OR},${.5+.5*a})`;c.lineWidth=1.2;c.stroke(p)}});
  if(q.baton>0&&!sansBaton){const a=q.baton;gl(c,863,G-77+AV+4,34,OR,.8*a);c.save();c.translate(863,G-77+AV);c.rotate(.1);c.strokeStyle=`rgba(${OR},${a})`;c.lineWidth=1.4;c.stroke(S('M-5 9C-4.5 -2 4.5 -2 5 9L7.5 12H-7.5Z'));c.restore()}}
/* dans l'eau (avant le plancher, qui en cache le pied) ; l'épave suspendue et la brume par-dessus */
function decoEau(c,t,o){const q=(o&&o.deco)||{},Sp=spr();
  for(const x of[COQ.x-40,COQ.x+30,RECIF.x+20])ring(c,x,424,46,3,'rgba(214,255,244,.28)',1.2);
  mettre(c,Sp.coque,{x:Sp.coque.px,y:Sp.coque.py});mettre(c,Sp.recif,{x:Sp.recif.px,y:Sp.recif.py});decoContre(c,q,true);bitte(c,t,q.bitte||{});bouee(c,t,q.bouee||{})}
function decoDyn(c,t,o,sansBaton){const q=(o&&o.deco)||{};if(q.baton>0&&!sansBaton)decoContre(c,{baton:q.baton},false);brume(c,t,q.brume||{});epaveS(c,t,q.epave||{})}
/* couches fixes, pré-rendues une fois : seuls nuages, vagues, écume et brume bougent */
const D1=calqueFixe(c=>{img(c,BG2);luneD(c)});
const D2=calqueFixe(c=>{img(c,pharePose(872,402,.7));epavesD(c);merFond(c)});
/* le même fond de mer sans le Phare de pierre lointain (menu), calculé seulement si le menu le demande */
let D2s=null;const D2sans=()=>D2s||(D2s=calqueFixe(c=>{epavesD(c);merFond(c)}));
const D3=calqueFixe(recifsD);
const D4=calqueFixe(coqueD);
const D5=calqueFixe(c=>{img(c,BR2);amarresD(c)});
/* le ciel de la maquette A19 (toutes couches sauf le plancher) ; (dx,dy) = décalage de l'ensemble */
/* o (menu seulement) : {sansPhare:1} omet le Phare lointain ; {ombre:(c,t)=>…} dessine entre les nuages et la mer */
function ciel(c,t,dx,dy,o){c.save();c.translate(dx,dy);img(c,D1);nuages(c,t);if(o&&o.ombre)o.ombre(c,t);img(c,o&&o.sansPhare?D2sans():D2);merVagues(c,t);img(c,D3);ecume(c,t);halo(c,480,404,620,44,'140,214,198',.26);brumeVie(c,t);img(c,D4);c.restore()}
/* le décor entier ; dy = décalage vertical (l'horizon remonte de AV : les personnages sont sur le plancher, comme en A18) */
/* plein cadre : un fond sombre sous tout le décor, en repère écran (tremblement, zoom et décalage compris : aucun bord nu) */
function pleinCadre(c,col){c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=col;c.fillRect(0,0,c.canvas.width,c.canvas.height);c.restore()}
function decor(c,t,dy,sansBaton,o){pleinCadre(c,'#04141c');c.save();c.translate(0,dy);c.fillStyle='#04141c';c.fillRect(-20,-60,W+40,70);ciel(c,t,0,0,o);if(!(o&&o.sansPhare))decoEau(c,t,o);img(c,D5);if(!sansBaton){c.save();c.translate(0,AV);img(c,BATON);c.restore()}if(!(o&&o.sansPhare))decoDyn(c,t,o,sansBaton);c.fillStyle='#05090d';c.fillRect(-20,H-1,W+40,90);c.restore()}

/* >>> la tour : pièces, tentacules, optique (retouches du 28/11), calques fixes pré-calculés */
let LQ=null;const boucheL=i=>bouche(LQ[i]);
const POSE0=()=>{const p={};LISTE.forEach(([n,,,T])=>p[n]=abs({...T}));return p};
/* pose de base calculée une fois (lecture seule) ; la scène de la tour réutilise les mêmes objets d'une image à l'autre */
let POSEB_=null;const POSEB=()=>POSEB_||(POSEB_=POSE0());
const POSE_=Object.create(null),SANS_=Object.create(null),NOSANS=new Set(['yL','yR','epL','epR','cape']);
function poseImage(){const B=POSEB();for(const k in POSE_)delete POSE_[k];for(const n in B){const o=POOLP[n]||(POOLP[n]={});Object.assign(o,B[n]);POSE_[n]=o}return POSE_}
const POOLP={};
const mv_=(n,k,v)=>{if(POSE_[n])POSE_[n][k]+=v};
const K_D1=[[.5,4],[2.7,-4],[4.4,0]],K_D2=[[.8,-5],[3.0,3],[4.4,0]],K_D3=[[1.1,3],[3.3,-3],[4.4,0]],K_EL=[[.9,.07],[1.7,.14],[2.5,-.05],[3.9,0]],K_ER=[[1.3,-.07],[2.1,-.14],[2.9,.05],[3.9,0]],K_PI=[[1.9,-5],[2.3,-10],[3.5,2],[4.0,0]],K_LB=[[2.9,-4],[4.2,0]],N_D3=['cage','tete','veilleuse'];
const ROUILLES=[[.5,TX-60,G-110],[.8,TX+50,G-196],[1.1,TX-40,G-290],[2.7,TX+60,G-110],[3.0,TX-50,G-196]];

/* un calque fixe rogné : (ox,oy,w,h) en repère de maquette */
function calqueRogne(ox,oy,w,h,fn){const e=nouvCalque();e.width=Math.round(w*K);e.height=Math.round(h*K);const x=e.getContext('2d');x.setTransform(K,0,0,K,-ox*K,-oy*K);fn(x);return{e,ox,oy,w,h}}
const poseRogne=(c,b,a=1)=>{c.save();c.globalAlpha*=a;c.drawImage(b.e,b.ox,b.oy,b.w,b.h);c.restore()};
const STAT=calqueRogne(TX-260,G-330,520,360,x=>{racines(x,0);chaines(x,1)});
const FENS=calqueRogne(TX-110,G-260,220,240,x=>fen(x,1));
function sceneTour(c,t,s){const pose=poseImage(),mv=mv_;
  const d1=meca(t,K_D1),d2=meca(t,K_D2),d3=meca(t,K_D3);
  mv('t1','x',d1);mv('t2','x',d2);N_D3.forEach(n=>mv(n,'x',d3));
  mv('epL','r',meca(t,K_EL));mv('epR','r',meca(t,K_ER));
  const pi_=meca(t,K_PI);mv('brasLH','y',pi_);mv('brasRH','y',-pi_*.6);mv('brasLB','x',meca(t,K_LB));
  if(s.pose3)s.pose3(t,pose);
  /* blessures (WOUND_FX.chute) : à chaque gros contre une pièce se détache, tombe sur le récif et y reste ; un vide visible dans la tour */
  (s.woundTs||[]).forEach((w0,i)=>{const C=WOUND_FX.chute[i];if(!C||!pose[C.n])return;const q=pose[C.n],g=abs({x:C.x,y:C.y,r:C.r,sx:C.s||q.sx,sy:C.s||q.sy}),e=cl((t-w0)/C.d),b=e>=1?Math.max(0,Math.sin(Math.PI*cl((t-w0-C.d)/.3)))*8:0;
    pose[C.n]={...q,x:lp(q.x,g.x,e),y:lp(q.y,g.y,e*e)-Math.sin(Math.PI*e)*30-b,r:lp(q.r||0,g.r,e)+(e<1?e*3:0),sx:lp(q.sx,g.sx,e),sy:lp(q.sy,g.sy,e)};if(e>=1&&t-w0-C.d<.6)CFX.poussiere(c,g.x,G+3,(t-w0-C.d)/.6,50,90+i)});
  const ko=s.riposte?key(t,[[s.riposte,0],[s.riposte+.1,1],[s.riposte+.6,.5],[s.riposte+1.3,0]]):0;
  if(ko)for(const n in pose)if(!SOUCHE.has(n)){const h=(G-pose[n].y)/360;pose[n].x+=26*ko*h;pose[n].r+=.05*ko*h}
  LQ=lampes(t,s,{epL:pose.epL,epR:pose.epR});
  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,210,11,0,0,TAU);c.fill();
  poseRogne(c,STAT);
  /* le haut du phare est un seul bloc tournant : joug, lampes, cage, cloche */
  const y0=pose.yL,dx=Math.abs(y0.x-TX),joug=q=>{const s_=Math.sin(q.al),z=q.z;mettre(c,PC.yL,{x:TX+dx*s_,y:y0.y+8*z,r:y0.r*(-s_),sx:(s_<0?1:-1)*y0.sx*1.1*Math.max(.28,Math.abs(s_)),sy:y0.sy*(1+.15*z)})};
  for(let i=0;i<LQ.length;i++){const q=LQ[i];if(q.z<-.08){joug(q);mettre(c,PC.epL,q)}}for(let i=0;i<LQ.length;i++){const q=LQ[i];if(q.z>=-.08&&q.z<=.5)joug(q)}
  for(const k in SANS_)delete SANS_[k];for(const n in pose)if(!NOSANS.has(n))SANS_[n]=pose[n];const sans=SANS_;
  lambeau(c,t);
  
  pieces(c,sans,{x:TX,y:G-278,r:31*(1+.04*Math.sin(t*1.3)),t,o:.62+(s.gueule?s.gueule(t):0)});
  tourne(c,LQ.th);
  const nuit=s.nuit?s.nuit(t):0;
  TOURS.forEach((w,i)=>{if(s.sansTour===i&&t>s.tw[0]&&t<s.tw[1])return;brin(c,wrapPts(w,t,i),w.e)});
  LQ.forEach((q,i)=>{if(q.z>=-.08){if(q.z>.5)joug(q);mettre(c,i?PC.epR:PC.epL,q)}});
  if(nuit>0)pleinCadre(c,`rgba(0,4,9,${.72*nuit})`);   // voile de la Nuit en repère écran : la tour est décalée (LX, GY, ACT_DY) et l'écran tremble, un rectangle du repère maquette laissait une bande nue en haut et à gauche
  poseRogne(c,FENS,1-nuit);LQ.forEach((q,i)=>{if(q.z>=-.08&&!(s.eteinte&&s.eteinte(t,i)))oeil(c,q,1-nuit)});gl(c,TX,G-280,112,'111,240,255',.34*(1-nuit));
  const u=(t/1.6)%1;if(!nuit){c.save();c.globalAlpha=Math.sin(Math.PI*u)*.75;c.fillStyle='#eafeff';c.fillRect(TX-22+44*u-2,G-306,4,44);c.restore()}
  for(const[h,x,y]of ROUILLES)rouille(c,x,y,S01(t%4.8,h+.14,.6))}

/* >>> sorts : éclair, faisceau, pics, fouet, pierres, vague (code de la maquette, temps du jeu en paramètres) */
const L0=()=>[LAMP.x,LAMP.y],H0=()=>[IMP.x,IMP.y],SOMMET=()=>[TX,G-280],MIDX=()=>lp(IMP.x,TX,.42);
/* éclair : crépitement autour de la lampe (t0..h-.15), trait brisé (h-.15..h+.12) */
function eclair(c,t,t0,h,src){if(t>t0&&t<h-.15){const k=S01(t,t0,Math.max(.1,h-.15-t0));gl(c,...src,26+40*k,'190,250,255',.9);for(let i=0;i<4;i++){const a=i*1.57+Math.floor(t*18);bolt(c,src,[src[0]+Math.cos(a)*34*k,src[1]+Math.sin(a)*34*k],1.2,k,i+Math.floor(t*18))}}if(t>=h-.15&&t<h+.12)bolt(c,src,[IMP.x,IMP.y],4,1-S01(t,h,.12),h*7)}
/* Nuit du Phare : la lampe s'allume juste avant de tirer */
function eclairNuit(c,t,t0,h,src){if(t>t0&&t<h){gl(c,...src,60,'200,252,255',S01(t,t0,.2));dot(c,...src,8,'#eafeff')}if(t>=h-.15&&t<h+.12)bolt(c,src,[IMP.x,IMP.y],4,1-S01(t,h,.12),h*5)}
/* faisceau parti de la bouche de la lampe qui pivote : cône fin (pre) puis plein ; B = {side,ts,D,pre,x0,bx} */
function balai(c,t,B){const src=boucheL(B.side);if(t>=B.ts-B.pre&&t<B.ts)faisceau(c,src,B.x0,false,S01(t,B.ts-B.pre,.2));if(t>=B.ts&&t<B.ts+B.D)faisceau(c,src,B.bx,true,1);if(t>=B.ts-B.pre&&t<B.ts+B.D){mettre(c,B.side?PC.epR:PC.epL,LQ[B.side]);oeil(c,LQ[B.side],.9)}}
/* les récifs partent du pied de la tour et avancent : une dent après l'autre pendant l'annonce (t0..h) */
function recifs(c,t,t0,h){const x0=TX-135,x1=IMP.x-24,dur=Math.max(.3,h-t0),dep=h-dur,n=9;for(let i=0;i<=n;i++){const u=i/n,quand=dep+(dur-.06)*u,a=S01(t,quand-.06,.1),b=1-S01(t,quand+(i===n?.4:.2),.3);if(a*b<=0)continue;const x=lp(x0,x1,u);dent(c,x,(38+u*62+(i%2)*12)*eo(a)*b);sparks(c,x,G,(t-quand)/.35,5,26,'#cff7ef',i);if(i<n)gl(c,x,G,34,'111,240,255',.5*a*b)}}
/* le fouet : l'un des tentacules qui ceinturent la tour se desserre (t0..ti-.28), se cambre, claque en .28 s, se réenroule */
function fouet(c,t,t0,ti){const i=1,w=TOURS[i];if(t<=t0||t>=ti+.7)return;const A_=wrapPts(w,t,i);
  const haut=[[TX-60,w.y-6],[TX-130,w.y-120],[TX-250,w.y-190],[TX-250,w.y-70]],coup=[[TX-60,w.y-6],[TX-170,w.y-90],[TX-300,IMP.y-110],[IMP.x,IMP.y]];
  const base=[A_[3],A_[2],A_[1],A_[0]];const mix_=(P,Q,k)=>P.map((p,j)=>[lp(p[0],Q[j][0],k),lp(p[1],Q[j][1],k)]);
  const src=[A_[0],A_[1],A_[2],A_[3]];const ordre=src[3][0]<src[0][0]?src:base;
  const pose=g=>g<ti-.28?mix_(ordre,haut,eio(S01(g,t0,ti-.28-t0))):g<ti?mix_(haut,coup,ei(S01(g,ti-.28,.28))):mix_(coup,ordre,eio(S01(g,ti+.04,.66)));
  const P=pose(t);
  if(t>ti-.28&&t<ti+.18){const pts=[];for(let j=0;j<=6;j++){const g=Math.max(ti-.28,t-j*.03);pts.push(pose(g)[3])}   // traînée courte : la pointe sur ses 6 derniers pas, qui s'efface avec le geste
    const fin=1-S01(t,ti,.18);for(let j=0;j<6;j++)ln(c,[pts[j],pts[j+1]],`rgba(207,247,239,${.5*fin*(1-j/6)})`,7*(1-j/6)+1)}
  chair(c,[[TX,G-262],[TX-40,w.y-70],[P[0][0]+30,P[0][1]-30],P[0]],w.e*1.2,.9);chair(c,P,w.e*1.5,.22)}
/* une pierre de la tour : l'anneau tremble sur son étage (t0..tl), vole en cloche (tl..ti), puis retourne à sa place (okT..+.8) */
function pierre(c,t,t0,tl,ti,okT,nom){const o=POSEB()[nom];if(!o||t<=t0||(okT!=null&&t>=okT+.8))return;let x=o.x,y=o.y,r=0;
  if(t<tl){gl(c,x,y,70,'200,250,255',S01(t,t0,tl-t0));rouille(c,x,y,S01(t,t0,tl-t0));x+=Math.sin(t*60)*2.5}
  else if(okT==null){const k=ei(S01(t,tl,ti-tl));x=lp(o.x,IMP.x,k);y=lp(o.y,IMP.y,k)-Math.sin(Math.PI*k)*60;r=k*TAU*1.5}
  else{const k=eio(S01(t,okT,.8));x=lp(IMP.x+60,o.x,k);y=lp(IMP.y-50,o.y,k);r=(1-k)*5}
  cerceau(c,x,y,o.r+r,1,o)}
/* la vague du Phare : gerbe au pied de la tour puis la lame traverse ; bx = abscisse de la lame (le jeu la porte) */
function vagueP(c,t,ts,bx,hMax){sparks(c,TX-120,G,(t-ts)/.5,18,80,'#cff7ef',1);if(t>ts)vague(c,bx,lp(30,hMax,eo(S01(t,ts,.5))),1)}

/* >>> ripostes (une par sort) et contres de rage : formules des maquettes, lancées par le jeu (k = 0..~1,5) */
function dent(c,x,h,or){if(h<3)return;h*=1.18;const g=c.createLinearGradient(x-18,G-h,x+14,G);g.addColorStop(0,or?'#fff0b0':'#7fd6cc');g.addColorStop(.45,or?'#c99a3c':'#23707a');g.addColorStop(1,or?'#6d4c1c':'#0a2a34');
  c.beginPath();c.moveTo(x-22,G+8);c.lineTo(x-11,G-h*.45);c.lineTo(x-17,G-h*.56);c.lineTo(x-1,G-h);c.lineTo(x+7,G-h*.5);c.lineTo(x+15,G-h*.63);c.lineTo(x+24,G+8);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='#021016';c.lineWidth=4;c.stroke();c.strokeStyle=or?'#fff6cc':'#d6fff6';c.lineWidth=1.5;c.stroke();
  c.beginPath();c.moveTo(x-1,G-h);c.lineTo(x+7,G-h*.5);c.lineTo(x+15,G-h*.63);c.lineTo(x+24,G+8);c.lineTo(x+4,G+8);c.lineTo(x+1,G-h*.4);c.closePath();c.fillStyle='rgba(0,10,16,.4)';c.fill();ln(c,[[x-9,G-h*.42],[x-3,G-h*.2],[x-8,G]],'rgba(0,12,18,.6)',2)}
/* ---------- le lambeau de cape coincé sous un pied ---------- */
function lambeau(c,t){const w=Math.sin(t*1.6)*3,x=TX-150;c.save();c.translate(x,G);
  c.beginPath();c.moveTo(14,-17);c.bezierCurveTo(-18,-20,-30,-5,-52,-8);c.bezierCurveTo(-70,-11,-82,-3+w*.4,-104,-12+w);c.lineTo(-92,-3+w*.5);c.lineTo(-112,3+w*.3);c.lineTo(-86,3);c.lineTo(-94,10);c.bezierCurveTo(-62,6,-40,12,-16,7);c.lineTo(14,6);c.closePath();
  const g=c.createLinearGradient(0,-18,0,10);g.addColorStop(0,'#46569e');g.addColorStop(.5,'#2b346c');g.addColorStop(1,'#151a3c');c.fillStyle=g;c.fill();c.strokeStyle='#050818';c.lineWidth=2.4;c.stroke();
  ln(c,[[10,-15],[-18,-11],[-40,-4],[-66,-5],[-100,-10+w]],'rgba(160,178,255,.85)',1.6);ln(c,[[8,-4],[-24,-1],[-50,4],[-84,0]],'rgba(6,9,30,.8)',3);ln(c,[[6,-9],[-22,-5],[-44,1]],'rgba(130,148,220,.45)',2);c.restore()}
function cerceau(c,x,y,r,s=1,o){mettre(c,PC.anneau,{x,y,r,sx:o?o.sx:1.7*s,sy:o?o.sy:1.2*s})}
const arcP=(c,a,m,b,k,w=7)=>{if(k<=0||k>=1.25)return;const q=[],k1=cl(k),k0=cl(k-.28);for(let i=0;i<=16;i++)q.push(bez(a,m,b,lp(k0,k1,i/16)));ln(c,q,OC(.3),w*2.6);ln(c,q,OC(1),w);ln(c,q,'#fff',w*.35);const h=bez(a,m,b,k1);gl(c,...h,40,OR,.9)};
const suivre=(c,pts,k,w=6)=>{if(k<=0||k>=1.3)return;const n=pts.length-1,at=u=>{const i=Math.min(n-1,Math.floor(u*n)),f=u*n-i;return[lp(pts[i][0],pts[i+1][0],f),lp(pts[i][1],pts[i+1][1],f)]},q=[];for(let i=0;i<=24;i++)q.push(at(lp(cl(k-.35),cl(k),i/24)));ln(c,q,OC(.3),w*3);ln(c,q,OC(1),w);gl(c,...at(cl(k)),38,OR,1)};
const courbe=(a,m,b,n=14)=>Array.from({length:n+1},(_,i)=>bez(a,m,b,i/n));
function vagueOr(c,k,x1,h=90){if(k<=0||k>=1.15)return;vague(c,0,0,0);const x=lp(IMP.x,x1,cl(k));c.save();c.translate(x,0);c.scale(-1,1);lameOn(c,G,h*.2,h*.9,1-S01(k,.9,.25),typeof gt==='number'?gt:0,'amber');c.restore();gl(c,x,G-20,80,OR,.7)}   // the gold wave runs towards the Lighthouse: crest turned to the right (mirrored)
const zig=(c,a,b,k,seed,w=1)=>{if(k<=0)return;const n=14,q=[],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;for(let i=0;i<=n;i++){const u=i/n*cl(k),j=i&&i<n?((Math.sin(seed*91.7+i*47.3)*43758)%1)*11:0;q.push([a[0]+dx*u-dy/l*j,a[1]+dy*u+dx/l*j])}ln(c,q,OC(.28),15*w);ln(c,q,OC(1),5*w);ln(c,q,'#fff',2*w);return q[n]};
function eclatsRoc(c,x,y,u,n,vit,seed){if(u<=0||u>=1)return;let g_=seed*97+11;const r=()=>(g_=(g_*16807)%2147483647)/2147483647;for(let i=0;i<n;i++){const a=-.15-r()*1.7,v=vit*(.4+r()),px=x+Math.cos(a)*v*u,py=y+Math.sin(a)*v*u+vit*1.5*u*u;c.save();c.globalAlpha=1-u*u*u*u;c.translate(px,py);c.rotate(r()*6+u*9);const s=9+r()*15;c.beginPath();c.moveTo(-s,s*.5);c.lineTo(-s*.2,-s);c.lineTo(s,-s*.1);c.lineTo(s*.4,s*.8);c.closePath();c.fillStyle=i%2?'#2f8a92':'#175560';c.fill();c.strokeStyle='#021016';c.lineWidth=3.5;c.stroke();c.strokeStyle='#ffe9a8';c.lineWidth=1.6;c.stroke();c.restore()}}
function recifBrise(c,k,vis){const x0=IMP.x+8,x1=TX-138,n=9;for(let i=0;i<=n;i++){const u=i/n,x=lp(x0,x1,u),h=46+(1-u)*34+(i%2)*14,th=.04+u*.68;
    if(k<th){dent(c,x,h*vis);if(k>0){const f=cl(k/th);gl(c,x,G-h*.4,30,OR,f*.8);ln(c,[[x-2,G-h*vis*.8],[x+5,G-h*vis*.45],[x-4,G-h*vis*.2],[x+3,G]],OC(f),2.5)}}
    else{const v=(k-th)/.4;eclatsRoc(c,x,G-h*.4,v,7,90,i+1);gl(c,x,G-20,60*(1-cl(v))+1,OR,1-cl(v))}}
  const v=(k-.76)/.5;eclatsRoc(c,x1+20,G-20,v,26,190,77);if(v>0&&v<1)for(let i=0;i<7;i++)gl(c,x1-40+i*26,G-14-i%3*18-40*v,26+34*v,'150,190,190',.5*(1-v))}
function charge(c,t,d,run){const k=S01(t,d,run-d),x=LAMP.x,y=LAMP.y,vo=S01(t,d,.3)*(1-S01(t,run+1.0,.5));if(vo<=0)return;
  c.fillStyle=`rgba(1,3,12,${.62*vo})`;c.fillRect(-30,-30,W+60,H+60);gl(c,x,y,150,OR,vo*.8);
  if(t<run+.1){for(let i=0;i<46;i++){const a=i*2.399,u=(k*2.2+(i*.137))%1,r=(1-u)*(190+(i%7)*34),r2=r+18+30*u;ln(c,[[x+Math.cos(a)*r2,y+Math.sin(a)*r2],[x+Math.cos(a)*r,y+Math.sin(a)*r]],OC(u*vo),1.5+2.5*u)}
    for(let i=0;i<3;i++){const u=(k*2.4+i/3)%1;ring(c,x,y,150*(1-u)+8,150*(1-u)+8,OC(u*.9),2+3*u)}
    gl(c,x,y,30+80*k,'255,252,230',k);dot(c,x,y,6+14*k,'#fffdf0')}
  for(let i=0;i<14;i++){const a=i/14*TAU+t*1.4;ln(c,[[x+Math.cos(a)*(24+20*k),y+Math.sin(a)*(24+20*k)],[x+Math.cos(a)*(50+120*k),y+Math.sin(a)*(50+120*k)]],OC(.5*k*vo),3)}
  const u=(t-run)/.4;if(u>0&&u<1){ring(c,x,y,40+760*eo(u),30+520*eo(u),OC(1-u),22*(1-u)+2);gl(c,x,y,320*(1-u)+40,'255,250,225',1-u)}}
function apotheose(c,t,hit,p){const u=t-hit;if(u<0||u>1.5)return;const[x,y]=p,a=1-S01(u,.15,.75);
  if(a>0){const w=150*eo(S01(u,0,.12))*a,g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,OC(0));g.addColorStop(.35,OC(.75*a));g.addColorStop(.5,`rgba(255,255,255,${a})`);g.addColorStop(.65,OC(.75*a));g.addColorStop(1,OC(0));c.fillStyle=g;c.fillRect(x-w,-30,w*2,G+40);
    for(let i=0;i<22;i++){const an=i*TAU/22+.13,r0=24+280*u,r1=r0+(i%3?90:190)*a;ln(c,[[x+Math.cos(an)*r0,y+Math.sin(an)*r0],[x+Math.cos(an)*r1,y+Math.sin(an)*r1]],OC(a),(i%3?3:7)*a)}
    c.fillStyle=OC(a);c.beginPath();c.ellipse(x,G+5,260*eo(S01(u,0,.3)),10,0,0,TAU);c.fill()}
  for(let i=0;i<3;i++){const v=(u-i*.12)/.6;if(v>0&&v<1)ring(c,x,y,30+420*eo(v),30+300*eo(v),OC(1-v),16*(1-v)+1)}
  sparks(c,x,y,u/.9,60,340,'#fff3c4',17);
  for(let i=0;i<40;i++){const px=x+((i*97)%360-180)+Math.sin(u*5+i)*12,py=G-((i*53)%150)-u*(60+(i%5)*34),al=(1-S01(u,.8,.7))*S01(u,.1,.2);dot(c,px,py,1.5+(i%3),OC(al))}
  if(u<.3){c.fillStyle=`rgba(255,248,220,${.45*(1-u/.3)})`;c.fillRect(-30,-30,W+60,H+60)}}
const RIPF={
 bolt(c,k,o){suivre(c,[H0(),[MIDX(),G-6],boucheL(o.lamp)],k*1.2,5)},
 /* faisceau (planche c2-p3, 6a) : le rayon ricoche sur les trois vitres de la coque épave (une étincelle à chaque vitre) puis revient à la lampe ; tête sur la lampe à l'impact (k = .8) */
 beam(c,k,o){const b=boucheL(o.lamp),V=VITRES.map(([x,y])=>[x-(o.dx||0),y-AV]),p=[L0(),V[0],[(V[0][0]+V[1][0])/2,V[0][1]-12],V[1],[(V[1][0]+V[2][0])/2,V[1][1]-12],V[2],b];
  suivre(c,p,k*1.25,7);V.forEach((v,i)=>sparks(c,...v,(k*1.25-(2*i+1)/6)/.3,8,26,'#fff3c4',i+1));sparks(c,...b,(k-.6)/.6,26,110,'#fff3c4',4)},
 spike(c,k,o){if(k<1.4)recifBrise(c,k,eo(S01(o.tt,0,.25)))},
 whip(c,k){suivre(c,courbe(H0(),[TX-250,G-230],[TX-80,G-168]).concat([[TX,G-262]]),k*1.2,7)},
 chunk(c,k,o){const q0=POSEB()[o.nom];if(q0&&k>0&&k<1){const q=bez(H0(),[MIDX(),40],[q0.x,q0.y],k);gl(c,...q,70,OR,.9);cerceau(c,q[0],q[1],q0.r+(1-k)*12,1,q0)}
  if(q0&&k>=1&&k<1.6){const u=(k-1)/.6;for(let i=0;i<2;i++){const v=cl(u*1.3-i*.3);if(v>0&&v<1)ring(c,q0.x,q0.y,22+30*v,12+18*v,OC(1-v),2.4*(1-v)+.6)}}},   // l'anneau d'origine tinte (planche c2-p3, 6a)
 kwave(c,k){vagueOr(c,k*1.2,TX-90,130)},
 tide(c,k){if(k>-.3&&k<1.4)recifBrise(c,k,eo(S01(k,-.3,.25)));vagueOr(c,k*1.2,TX-90,150)},
 night(c,k){if(k<=0)return;if(k<.5)gl(c,...L0(),900*k,OR,.8*(1-k));arcP(c,L0(),[MIDX()+10,20],SOMMET(),(k-.2)*1.7,9)},
 morse(c,k){if(k>0&&k<.45)ln(c,[L0(),boucheL(1)],OC(1),11);[[.5,0],[.72,1]].forEach(([a,i])=>{if(k>a&&k<a+.14)ln(c,[L0(),boucheL(i)],OC(1),5)});sparks(c,...SOMMET(),(k-.85)/.4,18,90,'#fff3c4',2);
  [[0,.45],[.5,.14],[.72,.14]].forEach(([a,d])=>{const u=(k-a)/(d+.3);if(u>0&&u<1)ring(c,IMP.x+30,G+4,24+120*eo(u),6+26*eo(u),`rgba(159,242,255,${.6*(1-u)})`,3*(1-u)+1)})},   // anneau d'eau : un par signal, il s'élargit et s'efface (ligne seule, pas de lueur)
 dazzle(c,k){if(k<=0||k>1.2)return;const e=cl(k*1.5);ln(c,[L0(),[lp(LAMP.x,SOMMET()[0],e),lp(LAMP.y,SOMMET()[1],e)]],OC(1-S01(k,.85,.35)),8+34*cl(k));gl(c,...SOMMET(),60+200*cl(k),OR,e*(1-S01(k,.85,.35)));gl(c,...L0(),90,OR,1-k)}};
const RIPP={bolt:o=>boucheL(o.lamp),beam:o=>boucheL(o.lamp),spike:()=>[TX-60,G-70],whip:()=>[TX-40,G-190],chunk:()=>[TX-40,G-170],kwave:()=>[TX-60,G-60],tide:()=>[TX-60,G-60],night:SOMMET,morse:SOMMET,dazzle:SOMMET};
/* la grande foudre des contres de rage et de l'ultime : le ciel se charge, puis trois frappes d'or et de blanc tombent sur le point d'impact,
   éclair plein écran, fourches, onde sur le sol, gerbe (ult = l'assaut final, plus grand) */
function foudreRage(c,tm,hitM,p,ult){const u=tm-hitM,k=ult?1.4:1;
  if(u<0){const a=S01(tm,hitM-.55,.55);if(a<=0)return;gl(c,p[0],p[1]-140,300*k,'255,246,204',.4*a);
    for(let i=0;i<6;i++){const sx=p[0]+(i-2.5)*84+Math.sin(tm*37+i*2)*22;zig(c,[sx,-30],[p[0]+(i-2.5)*16,p[1]-30],a*.7,Math.floor(tm*28)+i*7,.45*k)}return}
  if(u>1.2)return;
  const fl=1-S01(u,0,.2);if(fl>0){c.fillStyle=`rgba(255,250,232,${.9*fl*(ult?1:.8)})`;c.fillRect(-30,-30,W+60,H+60)}
  for(let j=0;j<4;j++){const t0=j*.1;if(u<t0||u>=t0+.3)continue;const a=1-S01(u,t0,.3),sd=j*13+1,top=[p[0]+(j-1.5)*52,-30];
    zig(c,top,p,1,sd,(2.6*a+.4)*k);
    for(let b=0;b<5;b++){const f=.15+b*.15,q=[lp(top[0],p[0],f)+Math.sin(sd+b)*12,lp(top[1],p[1],f)];zig(c,q,[q[0]+(b%2?1:-1)*(120+b*34),q[1]+100+b*26],a,sd*3+b,.7*k)}}
  const a2=1-S01(u,.1,1.0);if(a2>0){[-1,1].forEach(d=>{zig(c,[p[0]+d*60,p[1]+8],[p[0]+d*(240+260*u)*k,G+4],a2,Math.floor(u*20)+d,.9);zig(c,[p[0],p[1]],[TX-80+d*120,G-60],a2,5+d,.6)})}
  for(let i=0;i<4;i++){const v=S01(u,i*.07,.6);if(v>0&&v<1)ring(c,p[0],G+4,60+700*k*eo(v),8+60*k*eo(v),OC(1-v),(14-i*3)*(1-v)+1)}
  gl(c,p[0],p[1],340*k*(1-.5*S01(u,0,1.2)),OR,.9*(1-S01(u,.2,1)));sparks(c,p[0],p[1],u/.9,70,380*k,'#fff3c4',29)}
const RAGES=new Set(['night','morse','dazzle']);   // Nuit (rage 1), Morse (rage 2) et assaut final seulement : la Marée montante tourne dans la rotation normale du jeu, son contre reste simple
/* o = {sp, tt (s depuis le début du contre), hitAt (s, impact sur le boss), lamp, nom}. La maquette met 0,55 s entre la charge et l'impact
   (1,25 s pour une rage) : le jeu garde son propre impact (hitAt), le temps de la maquette est donc ramené sur le sien. */
function riposte(c,o){const rage=RAGES.has(o.sp),hitM=rage?1.25:.55,run=rage?.7:0,tm=o.tt<o.hitAt?o.tt*hitM/o.hitAt:hitM+(o.tt-o.hitAt)*(rage?1.39:1),k=(tm-run)/(hitM-run)*.8,f=RIPF[o.sp];if(!f)return;
  if(rage)charge(c,tm,0,run);gl(c,...L0(),90,OR,S01(tm,-.3,.3)*(1-S01(tm,run+.3,.3)));f(c,k,o);
  const p=RIPP[o.sp](o);if(p){impactBoss(c,tm,hitM,p);if(rage){apotheose(c,tm,hitM,p);foudreRage(c,tm,hitM,p,o.sp==='dazzle')}}}
/* >>> A16 : entrée de la phase III (maquette-a16-carcasse.html, transformation), code de la maquette porté tel quel ; seuls changent :
   le décor et le Veilleur (ceux du jeu, dessinés par le jeu), le dôme du geste (celui du jeu, CINE_P3.guard), la caméra (celle du jeu), le fondu d'entrée (cineOverlay).
   Rend la secousse de la maquette (cam.sh). */
const GIT={ancre:[176,-92,.42,.52],harpon:[-250,20,-1.5,.95],epL:[-146,34,-1.62,.9],epR:[186,36,1.68,.9],brasLB:[-60,52,1.5,1],brasLH:[-4,24,1.9,1],poing:[78,50,-1.35,.9]};
function carcasse(n,E){const g=GIT[n];if(g){const m=E.sx<0?-1:1;return{x:g[0]-10,y:g[1],r:g[2],sx:g[3]*m,sy:g[3]}}
  const haut=cl((-E.y-26)/160);return{...E,x:E.x-10-E.y*.025,y:E.y+34*haut}}
function entree(c,t,rt_){const F=CFX,COEUR={x:TX-17,y:G-158},burst=3.5;
  let sh=t<burst?seg01(t,1.5,1.8)*4:Math.max(0,14*(1-(t-burst)/.8));
  [5.8,6.8,7.5,8.0,8.5,9.2].forEach(h=>{if(t>h&&t<h+.3)sh=Math.max(sh,7*(1-(t-h)/.3))});
  const pose={};const flot=eo(seg01(t,burst,.55));
  LISTE.forEach(([n,,E0,T,st,d,lift],i)=>{
    const E=carcasse(n,E0),sol=!!GIT[n];
    let q;if(t<burst){const v=t>1.9&&!sol?seg01(t,1.9,1.6):0;q={...E,x:E.x+Math.sin(t*47+i*2)*v*2.2,y:E.y+Math.sin(t*39+i)*v*1.6}}
    else{const S0=sol?E:eclat(E,i,flot);const w=Math.sin(t*3+i)*3*flot*(sol?eio(seg01(t,st-.5,.5)):1);const k=eio(seg01(t,st,d));
      q=mix({...S0,x:S0.x+w,y:S0.y+w*.6},T,k);q.y-=Math.sin(Math.PI*k)*lift*.7;q.y=Math.min(q.y,sol?lp(Math.max(E.y,-4),-4,k):-4)}
    if(n==='cape'){const k=seg01(t,burst,1.3),v=t>1.9&&t<burst?seg01(t,1.9,1.6):0;
      q={...E,x:lp(E.x,-228,k)+Math.sin(k*TAU*1.5)*18*(1-k)+Math.sin(t*47)*v*2,y:lp(E.y,-14,ei(k)*.4+k*.6),r:lp(E.r||0,1.48,eio(k)),sx:lp(E.sx,E.sx*.68,k),sy:lp(E.sy,E.sy*.55,k)}}
    pose[n]=abs(q)});
  c.fillStyle='rgba(1,8,12,.6)';c.beginPath();c.ellipse(TX,G+6,210,11,0,0,TAU);c.fill();
  const ancien=t<burst;
  /* la méduse : jaillit du cœur, monte, puis redescend dans la lanterne */
  const up=eio(seg01(t,burst,1)),down=eio(seg01(t,9.2,.9));
  const mx=lp(COEUR.x,TX,up)+Math.sin(t*1.3)*16*up*(1-down),my=lp(lp(COEUR.y,G-340,up),G-290,down),mr=lp(lp(9,40,up),31,down);
  chaines(c,eio(seg01(t,8.9,1.1)),seg01(t,8.9,.4));
  const dansCage=t>10.1;
  /* le tissu bleu reste au sol, en arrière-plan, assombri */
  {const q=pose.cape;delete pose.cape;if(t>=burst){c.save();c.filter=`brightness(${lp(1,.62,seg01(t,burst,1.3))})`;mettre(c,PC.cape,q);c.restore()}else mettre(c,PC.cape,q)}
  pieces(c,pose,ancien?{ancien:true}:dansCage?{x:TX,y:G-278,r:31,t,o:.6}:null);
  if(ancien&&t>1.9){const k=seg01(t,1.9,1.6);glow(c,COEUR.x,COEUR.y,70+k*110,'111,240,255',.3+k*.5);
    c.save();c.globalAlpha=k;c.shadowColor='#6ff0ff';c.shadowBlur=10*K;[['M-36 -172L-62 -140L-56 -118L-76 -96',0],['M20 -188L58 -166L52 -138L74 -122',1],['M-8 -222L-20 -250L-2 -264L-12 -292',2],['M2 -146L12 -118L-4 -96L6 -70',3]].forEach(([d])=>{c.save();c.translate(TX-5,G+34);tr(c,d,'#d4feff',1.4+k*2);c.restore()});c.restore()}
  if(!ancien){
    /* les tentacules tiennent et portent chaque pièce, là où elle est */
    LISTE.forEach(([n,,,,st,d],i)=>{const a=cl((t-burst-.4)*2)*(1-seg01(t,st+d,.3));if(a<=0||n==='cape')return;const q=pose[n];
      tentacule(c,[mx,my+mr*.2],[mx+(i%2?70:-70),my+30+Math.sin(t*2+i)*24],[q.x+Math.sin(t*3+i)*30,q.y-70],[q.x,q.y-6],8,a*.9,false)});
    if(!dansCage)sansFond(c,mx,my,mr,t,1,lp(1,.55,down))}
  fenetres(c,seg01(t,10.1,.5));
  /* éclatement du cœur */
  const kb=(t-burst)/.7;if(kb>=0&&kb<1){F.etoile(c,COEUR.x,COEUR.y,150*(1-kb)+30,`rgba(240,255,255,${1-kb})`,10,.2)}
  F.eclats(c,COEUR.x,COEUR.y,(t-burst)/1.1,30,220,'#9ff2ff',5);F.eclats(c,COEUR.x,COEUR.y,(t-burst)/1.3,22,190,'#a86040',6);
  LISTE.forEach(([n,,,T,st,d],i)=>{const k=(t-st-d)/.55;if(n!=='cape'&&k>0&&k<1){const q=pose[n];if(T.y>-40)F.poussiere(c,q.x,G+2,k,50,i);F.eclats(c,q.x,q.y,k,7,46,'#9ff2ff',30+i)}});
  /* la lanterne du sommet s'allume */
  const ig=(t-10.1)/.6;if(ig>0&&ig<1)F.etoile(c,TX,G-280,170*(1-ig)+20,`rgba(232,254,255,${1-ig})`,12,0);
  if(t>10.1)glow(c,TX,G-280,120,'111,240,255',.4);
  /* premier faisceau : le Veilleur montre le geste (le dôme est celui du jeu) */
  const s=seg01(t,11.7,1.4);
  if(s>0&&s<1){const ox=TX-142,oy=G-273,bxf=lp(940,-60,s);glow(c,ox,oy,50,'200,250,255',.8);
    c.fillStyle='rgba(150,244,255,.3)';c.beginPath();c.moveTo(ox,oy-8);c.lineTo(bxf-52,G+4);c.lineTo(bxf+52,G+4);c.lineTo(ox,oy+8);c.fill();
    c.fillStyle='rgba(236,255,255,.75)';c.beginPath();c.moveTo(ox,oy-3);c.lineTo(bxf-17,G+4);c.lineTo(bxf+17,G+4);c.lineTo(ox,oy+3);c.fill();
    F.etoile(c,bxf,G+2,34,'rgba(236,255,255,.9)',7,t*4)}
  if(kb>=0)F.eclair(c,.65*(1-cl((t-burst)/.55)));if(t>10.1)F.eclair(c,.4*(1-cl((t-10.1)/.45)));
  F.air(c,t);
  return sh}
/* >>> blessures de la phase III (1er décembre 2026). Partie 1 : `chute` = la pièce qui tombe à la n-ième blessure [nom, x, y au sol (repère local), angle, durée de chute s].
   Partie 2 (la Sans-Fond) : de petites fentes de lumière sur son manteau (`fente`), une de plus par blessure ; écartées sur la tour (le dessin ne s'y prêtait pas). */
const WOUND_FX={chute:[{n:'tete',x:-222,y:-44,r:-1.5,d:.8},{n:'ancre',x:206,y:-86,r:-.62,d:.8,s:.6}]   /* mêmes places que le Phare effondré de la transition (DA4 SOL / A12 CHUTE) */,
  fente:[[[0,-30],[3,-21],[-1,-12],[4,-3],[0,6],[3,15],[-1,26]],[[0,-24],[-3,-15],[1,-6],[-3,3],[1,12],[-2,22]]],branche:[[[3,-21],[10,-27],[14,-26]],[[1,-6],[8,-9],[11,-6]]],eclat:.45,pulse:3.2,gouttes:5};
function fente(c,x,y,s,i,t,t0,col='111,240,255',ang=0){const P=WOUND_FX.fente[i%2],Bq=WOUND_FX.branche[i%2],a=.75+.25*Math.sin(t*WOUND_FX.pulse+i*2),e=cl((t-t0)/WOUND_FX.eclat),fl=t0>-9&&e<1?1-e:0;
  c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  const trait=(L,w,st)=>{for(let j=1;j<L.length;j++){const u=(j-.5)/(L.length-1),ww=w*(1-Math.abs(u-.5)*1.4);c.strokeStyle=st;c.lineWidth=Math.max(.3,ww);c.beginPath();c.moveTo(...L[j-1]);c.lineTo(...L[j]);c.stroke()}};
  trait(P,4,'rgba(2,8,12,.8)');trait(Bq,2.6,'rgba(2,8,12,.8)');
  c.globalCompositeOperation='screen';gl(c,0,0,36*(1+fl*1.5),col,.28*a+.55*fl);
  trait(P,6,`rgba(${col},${.3*a})`);trait(P,2.2,`rgba(${col},${a})`);trait(P,.9,`rgba(240,255,255,${a})`);trait(Bq,1.4,`rgba(${col},${.8*a})`);
  for(let k=0;k<WOUND_FX.gouttes;k++){const u=((t*.35+k/WOUND_FX.gouttes+i*.13)%1),px=P[P.length-1][0]+Math.sin(k*2.1)*3,py=P[P.length-1][1]+u*26;c.fillStyle=`rgba(${col},${.8*(1-u)*a})`;c.beginPath();c.arc(px,py,1.6*(1-u)+.4,0,TAU);c.fill()}
  c.restore()}
const pts=(imp,lamp)=>{IMP.x=imp.x;IMP.y=imp.y;LAMP.x=lamp.x;LAMP.y=lamp.y};
/* helpers de dessin prêtés aux plans d'intro et d'outro (63-cine-da.js) : mêmes fonctions que la maquette, aucune copie */
const X={sansFond,K,P,W,H,G,TAU,TX,glow,lisere,pc,tr,touches,ridge,lg,rnd,chaine,calque,nouvCalque,mettre,PC,LISTE,SOUCHE,abs,P_,riv,berniques,coul,RLIT,ARM_,VG};
return{fente,WOUNDS:WOUND_FX.chute,entree,X,AV,TX,G,IMP,LAMP,SOMMET,pleinCadre,faisceau,vague,zap:bolt,ln,ring,dot,sparks,cl,lp,eo,pts,decor,ciel,phare:pharePose,tour:sceneTour,eclair,eclairNuit,balai,recifs,fouet,pierre,vagueP,riposte,boucheL,POSE0,geste,key,eio,S01,gl:gl,dent,bez};

};return()=>L||(L=bati())})();
