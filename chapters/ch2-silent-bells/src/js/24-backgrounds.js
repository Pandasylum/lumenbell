/* ---------- backgrounds (Chapter II colour code: tide turquoise; no forge, no snow, no frozen lake, no aurora) ---------- */
const R2=mulberry(22),SHARDS=[...Array(16)].map(()=>({x:R2()*W,y:30+R2()*330,s:14+R2()*30,r:R2()*6,v:(R2()-.5)*.6,o:R2()*6}));
const R3=mulberry(33),STARS=[...Array(70)].map(()=>({x:R3()*W,y:R3()*260,r:.5+R3()*1.2,o:R3()*6}));
const CRACKS=[...Array(9)].map(()=>{const pts=[];let x=R3()*W,y=GY+12+R3()*90;for(let i=0;i<5;i++){pts.push([x,y]);x+=(R3()-.3)*90;y+=(R3()-.5)*20}return pts});
const SPRAY=[...Array(60)].map(()=>({x:R3()*W,y:R3()*H,v:14+R3()*24,d:R3()*6}));
const TCR=[...Array(6)].map(()=>{const pts=[];let x=760+(R3()-.5)*50,y=GY-250;for(let i=0;i<6;i++){pts.push([x,y]);x+=(R3()-.5)*22;y+=40}return pts});
/* rust on iron, verdigris on bronze */
/* ---------- cached static layers ----------
   The parts of a background that never move (skies, seas, floors, stone, hull frames, rocks) are drawn once into an off-screen canvas
   (one per layer, only the rows it needs) and laid with one drawImage per frame. A layer is rebuilt only when the pixel scale SC
   changes (a resize). Layers keep the painter's order: what moves is drawn live between two layers. When the frame is zoomed or
   rotated (a_cine zoom), the layers are not used: the same drawing runs live, exactly as before. */
function bgOK(){const m=ctx.getTransform();return Math.abs(m.a-SC)<1e-6&&Math.abs(m.d-SC)<1e-6&&!m.b&&!m.c}
/* LB.cacheLayer (shared/js/00-lb.js) : the drawing helpers of this chapter read the global ctx, so it is swapped to the layer's while fn runs */
function bgCache(w,h,fn,o){return LB.cacheLayer(w,h,x=>{const keep=ctx;ctx=x;try{fn()}finally{ctx=keep}},o)}
/* y0..y1: logical rows of the layer; fn draws it in logical coordinates (as the live code did) */
function bgLayer(id,y0,y1,fn){
  if(!bgOK()){fn();return}
  const ty=Math.floor(y0*SC),c=DA2.plane('p'+id[0],id,SC,()=>bgCache(W,y1,fn,{k:SC,y0}));
  ctx.drawImage(c,0,ty/SC,c.width/SC,c.height/SC)}
/* soft cloud of the reefs, one sprite per band b (same radial gradient and ellipse as before, centred in a 344 x 84 box) */
function cloudSprite(b){
  return DA2.plane('p3','cl'+b,SC,()=>LB.cacheLayer(344,84,x=>{const cg=x.createRadialGradient(172,42,10,172,42,170);cg.addColorStop(0,`rgba(${18+b*6},${36+b*8},${42+b*8},.75)`);cg.addColorStop(1,'rgba(10,30,36,0)');x.fillStyle=cg;x.beginPath();x.ellipse(172,42,170,40,0,0,Math.PI*2);x.fill()},{k:SC}))}
/* Phase II · the hold of the wreck, breached (maquette c2-combats, P2: BG2 + FAR2 + BR2, drawn here with the maquette's own code and colours).
   Everything fixed is drawn once in two cached layers (1a: wall, breach, frames, bells, rain streaks, grain; 1c: flooded floor, wreck, mist, grain);
   only the pools of light under the lantern and the Elder are live. Maquette ground G=424 -> game GY (one translate). */
const CALE=(()=>{
const MG=424,TAU=Math.PI*2,S=d=>new Path2D(d);
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const lg=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(q=>g.addColorStop(...q));return g};
const gl=(c,x,y,r,rgb,a)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
function brush(c,path,box,n,col,seed,ang,len,w){const r=rnd(seed);c.save();c.clip(path);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
function ridge(c,base,amp,seed,col){const r=rnd(seed),p=new Path2D();p.moveTo(0,H);let y=base,x=0;p.lineTo(0,y);while(x<W){const step=22+r()*46,ny=base+(r()-.6)*amp*2.6;p.quadraticCurveTo(x+step*.55,(y+ny)/2+(r()-.35)*10,x+step,ny);x+=step;y=ny}p.lineTo(W+40,H);p.closePath();c.fillStyle=col;c.fill(p);return p}
function chaine(c,p,n,s,col,hi){const f=u=>{const v=1-u;return [0,1].map(k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k])};let q=f(0);for(let i=1;i<=n;i++){const r=f(i/n),plat=i%2;c.save();c.translate((q[0]+r[0])/2,(q[1]+r[1])/2);c.rotate(Math.atan2(r[1]-q[1],r[0]-q[0]));
 c.strokeStyle='#14091a';c.lineWidth=s*.72;c.beginPath();c.ellipse(0,0,s,plat?s*.66:s*.15,0,0,TAU);c.stroke();c.strokeStyle=col;c.lineWidth=s*.4;c.stroke();c.strokeStyle=hi;c.lineWidth=s*.13;c.beginPath();c.ellipse(0,-.6,s,plat?s*.66:s*.15,0,Math.PI*1.05,Math.PI*1.75);c.stroke();c.restore();q=r}}
const brume=(c,y,h,a,k)=>{const q=rnd(k);for(let i=0;i<8;i++){const x=q()*1100-60,w=90+q()*170;c.save();c.translate(x,y+q()*h*.4);c.scale(w,h*.6);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(140,214,198,${a})`);g.addColorStop(1,'rgba(140,214,198,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,TAU);c.fill();c.restore()}};
const grain=(c,seed,n)=>{const q=rnd(seed);for(let i=0;i<n;i++){c.fillStyle=q()<.5?'rgba(220,255,240,.04)':'rgba(0,0,0,.075)';c.fillRect(q()*W,q()*H,1.2,1.2)}};
/* BG2: the breach plays the part of the moon (a great cold source behind the boss), the hull torn open around it */
function coque(c,fin){const G=MG,r=rnd(22);   // fin : ne change plus rien au dessin (même ciel A19), gardé pour les deux calques 1a / 1e
 DA3().ciel(c,0,0,0);   // la brèche montre le décor A19 (lune, Phare de pierre, récifs, épaves : fonction partagée 41-beacon-da.js), comme l'écran de fin de phase II et la phase III
 const trou='M526 106L520 62L584 84L628 52L668 78L724 50L770 74L842 54L866 84L912 74L898 118L934 134L884 154L920 192L896 262L934 300L902 372L930 424H500L486 372L452 384L476 316L428 290L470 236L440 188L492 170L470 112Z';const co=S('M-10 -22H970V434H-10Z'+trou);
 c.fillStyle=lg(c,0,0,0,G,[[0,'#070d12'],[.6,'#132028'],[1,'#22262a']]);c.fill(co,'evenodd');
 c.save();c.clip(co,'evenodd');for(let y=34;y<G;y+=27){let x=-r()*80;while(x<W){const w=230+r()*260;c.fillStyle=`rgba(${r()<.5?'96,74,70':'4,8,14'},${.12+r()*.22})`;c.beginPath();c.roundRect(x,y+r()*2,w-2,24,2);c.fill();c.fillStyle='rgba(140,200,190,.07)';c.fillRect(x+4,y+1,w-12,1.4);x+=w}}
 for(let i=0;i<260;i++){const x=r()*960,y=r()*G;c.strokeStyle='rgba(120,70,48,.10)';c.lineWidth=6;c.beginPath();c.moveTo(x,y);c.lineTo(x+r()*4,y+14+r()*30);c.stroke()}
 c.restore();c.strokeStyle='rgba(176,244,220,.5)';c.lineWidth=1.6;c.stroke(S(trou));
 [[96,296],[232,252]].forEach(([x,y])=>{gl(c,x,y,44,'90,220,200',.28);c.fillStyle='#2a1c18';c.beginPath();c.arc(x,y,21,0,TAU);c.fill();c.fillStyle=lg(c,0,y-15,0,y+15,[[0,'#8fe6d2'],[1,'#14585a']]);c.beginPath();c.arc(x,y,15,0,TAU);c.fill()})}
/* FAR2: frames in three planes, deck beams, the rusted bells (still, as in the maquette) */
function membrures(c){const G=MG,r=rnd(33);
 const couple=(x,ep,dx,col,rim)=>{const p=S(`M${x-ep} -10L${x+ep} -10C${x+ep+dx} 130 ${x+ep+dx*1.2} 290 ${x+ep+dx*.3} ${G}L${x-ep+dx*.3} ${G}C${x-ep+dx*1.2} 290 ${x-ep+dx} 130 ${x-ep} -10Z`);c.save();c.translate(1.8,0);c.fillStyle=rim;c.fill(p);c.restore();c.fillStyle=col;c.fill(p)};
 [150,330].forEach(x=>couple(x,8,24,'#16262e','rgba(130,210,196,.22)'));
 couple(56,17,40,'#0a121a','rgba(120,200,188,.3)');couple(426,15,34,'#0b151d','rgba(176,244,220,.55)');couple(936,19,-36,'#080f16','rgba(150,220,204,.35)');
 couple(606,5,-14,'rgba(8,28,34,.7)','rgba(176,244,220,.25)');
 c.fillStyle='#060b11';c.fill(S('M-10 -22H970V34Q480 8 -10 38Z'));c.strokeStyle='rgba(150,220,204,.22)';c.lineWidth=1.4;c.beginPath();c.moveTo(-10,38);c.quadraticCurveTo(480,8,970,34);c.stroke();
 for(let x=20;x<W;x+=150){c.fillStyle='#050a0f';c.fillRect(x,-12,24,60)}
 /* the rusted bells are no longer drawn here: they swing live (drawCloches) */}
/* BR2: flooded planks, the reflection of the breach, the wreck in the foreground */
function sol(c){const G=MG,r=rnd(17);
 c.fillStyle=lg(c,0,G,0,H,[[0,'#27363a'],[.35,'#121b20'],[1,'#05090d']]);c.fillRect(0,G,W,H-G+12);
 c.save();c.globalCompositeOperation='screen';for(let i=0;i<150;i++){const y=G+4+r()*r()*(H-G),x=668+(r()-.5)*(300+(y-G)*2);c.strokeStyle=`rgba(130,230,206,${.08+r()*.28*(1-(y-G)/140)})`;c.lineWidth=1+r()*1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+14+r()*50,y);c.stroke()}c.restore();
 c.strokeStyle='rgba(2,4,8,.7)';c.lineWidth=2;for(let x=-480;x<W+480;x+=74){c.beginPath();c.moveTo(W/2+(x-W/2)*.62,G+10);c.lineTo(x,H+12);c.stroke()}
 let x=-10;while(x<W){const w=46+r()*60;c.fillStyle=['#3a3434','#312f33','#443835'][r()*3|0];c.beginPath();c.roundRect(x+1,G+r()*2,w-2,13,3);c.fill();c.fillStyle='rgba(180,245,222,.28)';c.fillRect(x+4,G+1+r()*2,w-9,1.5);x+=w}
 c.fillStyle='#04080c';c.fill(S('M0 552V462L58 484L74 456L96 498L190 512L214 552ZM960 552V448L918 478L902 452L884 506L792 522L772 552Z'))}
/* streaks of water that drip from the deck, fixed (maquette: after the figures; the positions are the maquette's) */
function gouttes(c){const r=rnd(77);for(let i=0;i<104;i++)r();for(let i=0;i<9;i++){const x=70+i*108+r()*30,y=40+r()*340;c.strokeStyle='rgba(180,240,224,.45)';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.lineTo(x,y+7+r()*9);c.stroke()}}
/* cached layers: the whole maquette scene is translated so that its ground G meets the game's GY */
const dy=()=>GY-MG;
function layerA(fin){const c=ctx;c.save();c.translate(0,dy());coque(c,fin);membrures(c);brume(c,404,44,.26,4);gouttes(c);c.restore();c.save();grain(c,8,11000);c.restore()}
function layerC(){const c=ctx;c.save();c.translate(0,dy());sol(c);brume(c,448,30,.14,9);brume(c,514,40,.09,12);c.restore();grain(c,9,9000)}
/* live: the pool of lantern light that repaints the stone, and the red of the Elder on the floor (maquette draw(): overlay + screen on the ground row) */
const LANT={x:327,y:MG-166};
function lights(hx,bx,f){const c=ctx;c.save();c.beginPath();c.rect(0,GY-2,W,H);c.clip();
 c.translate(hx,GY+6);c.scale(1,.42);let g=c.createRadialGradient(0,0,0,0,0,270*f);g.addColorStop(0,'rgba(255,222,120,.75)');g.addColorStop(.45,'rgba(255,196,96,.26)');g.addColorStop(1,'rgba(255,190,90,0)');c.globalCompositeOperation='overlay';c.fillStyle=g;c.fillRect(-300,-300,600,600);c.globalCompositeOperation='screen';c.globalAlpha=.45;c.fillRect(-300,-300,600,600);c.restore();
 gl(c,hx,GY-166,200*f,'255,221,112',.46)}
/* the rusted bells of the deck: chain and bell in one sprite per bell (same drawing as the maquette), origin at the attachment (x,20) */
const CLOCHES=[[112,92,1],[236,140,.72],[372,66,.58],[884,104,.9]];
function clocheSprite(x,l,s,i){const w=110,h=Math.ceil(l+92);
  return DA2.plane('p1','cloche'+i,SC,()=>bgCache(w,h,()=>{const c=ctx;c.translate(55,10);chaine(c,[[0,0],[2,l*.35],[-2,l*.65],[0,l]],Math.round(l/11),5*s+2,'#4a2c24','#a06a50');c.save();c.translate(0,l);c.rotate((i%2?1:-1)*.07);c.scale(s,s);
  const b=S('M-28 46C-22 36 -22 6 -9 1Q0 -3 9 1C22 6 22 36 28 46Z');c.save();c.translate(2.5,0);c.fillStyle='rgba(150,225,205,.55)';c.fill(b);c.restore();c.fillStyle=lg(c,-26,0,26,0,[[0,'#2a1611'],[.45,'#6a3a24'],[1,'#33201a']]);c.fill(b);
  brush(c,b,[-28,0,56,46],26,'rgba(79,170,150,.38)',90+i,1.6,12,3);c.fillStyle='#1a0e0a';c.fillRect(-30,43,60,6);c.beginPath();c.arc(0,53,4.5,0,TAU);c.fill();c.restore()},{k:SC}))}
return{layerA,layerAFin:()=>layerA(true),layerC,lights,LANT,chaine,CLOCHES,clocheSprite,dy}})();
/* heavy slow pendulums: each bell is a damped spring (own period) that a screen shake kicks the moment it starts, so the swing
   begins with the impact, in step with it, then dies down by itself (decay, s). Looks only: nothing in the game reads it. */
const CLOCHE_T={per:[6.3,8.1,5.2,7.2],ph:[0,2.1,4.0,5.3],dir:[1,-1,1,-1],base:.02,kick:.34,full:14,min:.8,decay:4.2,max:.4,vmax:1.1};   // max = swing the bell approaches (soft limit, never a stop), vmax = speed cap (x max x w) so that the shocks of the entry do not pile up
let cloT=null,cloSh=0,cloS=null;
/* poussée donnée aux cloches par la réaction de l'eau (46-water-fx.js) : sens > 0 vers la droite (l'Ancien), k = force relative d'un coup d'écran */
function cloKick(sens,k){if(!cloS)return;const K=CLOCHE_T;CALE.CLOCHES.forEach((_c,i)=>{const w=2*Math.PI/K.per[i];cloS[i].v-=sens*k*K.kick*w})}
function drawCloches(t){const K=CLOCHE_T,dt=cloT==null?0:clamp(t-cloT,0,.1);cloT=t;
  if(!cloS)cloS=CALE.CLOCHES.map(()=>({a:0,v:0}));
  const sh=S.shake||0,d=sh-cloSh;cloSh=sh;const kick=d>K.min?Math.min(1,d/K.full):0;
  CALE.CLOCHES.forEach(([x,l,s],i)=>{const q=cloS[i],w=2*Math.PI/K.per[i];
    if(kick)q.v+=K.dir[i]*kick*K.kick*w;
    q.v=clamp(q.v,-K.max*K.vmax*w,K.max*K.vmax*w);
    for(let n=0;n<4&&dt;n++){const h=dt/4;q.v+=(-w*w*q.a-(2/K.decay)*q.v)*h;q.a+=q.v*h}
    q.a=clamp(q.a,-K.max*2,K.max*2);
    const c=CALE.clocheSprite(x,l,s,i),a=K.max*Math.tanh(q.a/K.max)+K.base*Math.sin(2*Math.PI*t/K.per[i]+K.ph[i]);
    ctx.save();ctx.translate(x,20+CALE.dy());ctx.rotate(a);ctx.drawImage(c,-55,-10,c.width/SC,c.height/SC);ctx.restore()})}

function bg1(fin){
  bgLayer(fin?'1e':'1a',0,GY+2,fin?CALE.layerAFin:CALE.layerA);   // fin : la brèche montre le décor A19 (écran de fin de phase II)
  drawCloches(rt);
  // the ceiling and its hatch seen from below (maquette A15, 54-cine-ancien.js): the leaf opens for the Watcher's drop, then stays shut all through the fight
  CA.ceiling();
  ctx.lineCap='butt';ctx.lineWidth=3;
  bgLayer('1c',GY-4,H,CALE.layerC);
  CALE.lights(HX+64.7,692,1+.05*Math.sin(rt*Math.PI*6)+.03*Math.sin(rt*Math.PI*14));
}

/* Phase I · the mirror hall at the foot of the Lighthouse: sea stone, arches open on the mist, floating mirror shards,
   a flooded floor that mirrors the hall (mirrorFloor, laid after the figures) and, on a stone step just above the water
   (so the water reflects it), the hatch down to the hold of the wreck: rusted, chained, a muffled bell tolling beneath */
const HATCH={x:470,w:150,face:16,top:12,toll:7.5,pre:1.2};   // toll: seconds between two muffled tolls under the hatch (phase I); pre: s before the leaves lift when the winch starts to turn (cinematic phase I -> II)
function hatchTop(){const h=HATCH,y1=GY-h.face,y0=y1-h.top;return{y0,y1,l0:h.x-h.w/2+10,r0:h.x+h.w/2-10,l1:h.x-h.w/2,r1:h.x+h.w/2}}
/* k = 0 closed ... 1 open (the winch pulls on the two chains, the leaves swing up on their outer hinges) */
function drawHatch(k){const h=HATCH,T=hatchTop(),y1=GY-h.face;
  // the stone step
  let g=ctx.createLinearGradient(0,y1,0,GY);g.addColorStop(0,'#1d3236');g.addColorStop(1,'#0c1a1d');ctx.fillStyle=g;ctx.fillRect(h.x-h.w/2-12,y1,h.w+24,h.face);
  ctx.fillStyle='#16272a';ctx.beginPath();ctx.moveTo(T.l0-12,T.y0);ctx.lineTo(T.r0+12,T.y0);ctx.lineTo(T.r1+12,y1);ctx.lineTo(T.l1-12,y1);ctx.closePath();ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;for(const x of[-40,10,55])ctx.strokeRect(h.x+x-30,y1,50,h.face);
  // the opening (dark, a faint sea light from the hold below)
  ctx.beginPath();ctx.moveTo(T.l0,T.y0);ctx.lineTo(T.r0,T.y0);ctx.lineTo(T.r1,T.y1);ctx.lineTo(T.l1,T.y1);ctx.closePath();
  g=ctx.createLinearGradient(0,T.y0,0,T.y1);g.addColorStop(0,'#000');g.addColorStop(1,'#0a1414');ctx.fillStyle=g;ctx.fill();
  if(k>0){ctx.save();ctx.clip();glow(h.x,T.y1,70,'rgba(79,224,204,.8)',.35*k);ctx.restore()}
  // the two leaves (rusted iron plates), swinging up from flat (0) to nearly upright
  const th=k*Math.PI/2*.92;
  for(const sd of[-1,1]){const hx0=sd<0?T.l0:T.r0,hx1=sd<0?T.l1:T.r1,cx0=h.x,cx1=h.x,c=Math.cos(th),s=Math.sin(th),half=h.w/2;
    const f0={x:hx0+(cx0-hx0)*c,y:T.y0-half*s*.8},f1={x:hx1+(cx1-hx1)*c,y:T.y1-half*s*.8};
    ctx.beginPath();ctx.moveTo(hx0,T.y0);ctx.lineTo(f0.x,f0.y);ctx.lineTo(f1.x,f1.y);ctx.lineTo(hx1,T.y1);ctx.closePath();
    g=ctx.createLinearGradient(hx1,0,f1.x,0);g.addColorStop(0,'#3a1e10');g.addColorStop(.6,'#5a2e16');g.addColorStop(1,'#2a160c');ctx.fillStyle=g;ctx.fill();
    ctx.strokeStyle='rgba(12,6,3,.85)';ctx.lineWidth=1.5;ctx.stroke();
    for(const q of[.35,.7]){ctx.beginPath();ctx.moveTo(lerp(hx0,f0.x,q),lerp(T.y0,f0.y,q));ctx.lineTo(lerp(hx1,f1.x,q),lerp(T.y1,f1.y,q));ctx.strokeStyle='rgba(20,10,5,.7)';ctx.lineWidth=2.5;ctx.stroke()}
    ell(lerp(hx1,f1.x,.5),lerp(T.y1,f1.y,.5)-2,4,2,'rgba(79,170,150,.35)')}
  // the chains of the winch: from the drum to each leaf (they never come off: slack at rest, taut while the wheel turns, they pull the leaves up)
  {const Z=WINCH,dy=MIR_DY+TRE.j;for(const sd of[-1,1]){const hx1=sd<0?T.l1:T.r1,f1={x:hx1+(h.x-hx1)*Math.cos(th),y:T.y1-h.w/2*Math.sin(th)*.8},px=lerp(hx1,f1.x,Z.q),py=lerp(T.y1,f1.y,Z.q);
    winchChain(Z.x+sd*(Z.drum-2),Z.y+dy+Z.drum-3,px,py-2,sd);ctx.strokeStyle='#0a0605';ctx.lineWidth=2.4;ctx.beginPath();ctx.ellipse(px,py-1,4,3,0,0,Math.PI*2);ctx.stroke()}}}
/* the muffled toll under the hatch: a ring on the water at the foot of the step (date in S.hatchRing) */
function hatchRing(){if(!S.hatchRing)return;const q=gt-S.hatchRing;if(q<0||q>2)return;
  ctx.strokeStyle=`rgba(200,250,240,${.35*(1-q/2)})`;ctx.lineWidth=1.5;for(let i=0;i<2;i++){const r=20+q*70+i*16;ctx.beginPath();ctx.ellipse(HATCH.x,GY+3,r,r*.1,0,0,Math.PI*2);ctx.stroke()}}
/* Phase I · the closed hall at the foot of the Lighthouse (decor of 30 Nov 2026, docs/decisions/2026-11-30-decor-phase1.md; replaces the sea windows and the A14 background).
   Fixed layer (mirFrame, pre-rendered once): the great lit arch behind the Voice (unchanged: the only big source of light with the lantern), the dark stone, a vault in depth
   (two nested arches) between two pillars, the beam and the supports of the winch, a staircase on the left, a cracked mirror and a small one, debris, the fringe of the vault.
   Live (salleVie, sprites made once, no gradient per frame): the winch wheel, ropes that sway, drips with rings; the chains are drawn by drawHatch (they hold the leaves).
   DECOR: x in game px, y in mockup units (floor 424, laid on the game floor by MIR_DY). All colours stay darker than the characters and the attacks.
   WINCH: x / y of the axle, r of the wheel, drum = radius of the drum the chains leave, sag = slack of the chains at rest (px), q = where on each leaf they hold (0 hinge .. 1 free edge),
   turns = turns of the wheel over the whole opening, jolt = jolt of a big attack (px, shake rise needed `min`, `full` = rise for the full jolt, decay s), vib = vibration of the chains (px).
   ROPES = [x, length, period s, amplitude px]; HALL_DRIPS = [x, period s]; HALL_DRIP: fall time and ring life (s). PROVISIONAL, to tune by eye. */
const DECOR={pil:[351,585],pw:14,vault:{cx:468,y0:36,spring:130,in0:70,in1:150},beam:{y0:98,y1:112,x0:352,x1:584},
  mir:{x0:240,x1:320,y0:150,y1:396},mir2:{x0:906,x1:944,y0:200,y1:292},
  deb:[[64,5,2.2],[132,7,1.3],[286,4,3.1],[640,6,.7],[904,7,2.6],[702,4,1.9]]};
const WINCH={x:470,y:148,r:30,drum:11,sag:20,q:.8,turns:1.4,jolt:3.2,min:5,full:14,decay:.5,vib:4};
const ROPES=[[118,92,7.3,5],[292,64,8.6,4],[884,84,6.7,5],[934,60,9.1,4],[420,46,7.9,3]];
const HALL_DRIPS=[[140,3.1],[330,4.3],[520,5.2],[650,3.7],[810,4.7]],HALL_DRIP={fall:.55,ring:.9};
const MIR_MX=676,MIR_CX=735,MIR_DX=MIR_CX-MIR_MX,MIR_DY=GY-424;
const MIR_MIST=[[396,44,.24,4],[452,30,.12,9],[516,40,.08,12]].map(([y,h,a,k])=>{const q=mulberry(k);
  return{y,h,a,b:[...Array(8)].map(()=>({px:q()*1100-60,w:90+q()*170,py:q()*h*.4,ph:q()*6}))}});
const MIR_G=424,OUV_P=new Path2D(`M548 ${MIR_G-22}L548 218C550 134 604 70 ${MIR_MX} 38C748 70 802 134 804 218L804 ${MIR_G-22}Z`);
/* an ogive between x0 and x1, from the springing y s to the apex y a (as a path, open at the bottom up to y b) */
const ogive=(x0,x1,s,a,b)=>{const m=(x0+x1)/2;return new Path2D(`M${x0} ${b}V${s}Q${x0} ${(s+a)/2} ${m} ${a}Q${x1} ${(s+a)/2} ${x1} ${s}V${b}`)};
/* a stone pillar with base and capital, pre-rendered in the fixed layer */
function pilier(x){const w=DECOR.pw,g=ctx.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'#22464f');g.addColorStop(.45,'#183840');g.addColorStop(1,'#0a1e24');
  ctx.fillStyle=g;ctx.fillRect(x-w,96,2*w,308);ctx.fillStyle='rgba(190,235,215,.38)';ctx.fillRect(x-w,96,1.8,308);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x+w-5,96,5,308);
  ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=1.2;for(let y=130;y<400;y+=44){ctx.beginPath();ctx.moveTo(x-w,y);ctx.lineTo(x+w,y);ctx.stroke()}
  // capital: slab, flared neck; base: moulding, plinth
  ctx.fillStyle='#1a3a42';ctx.beginPath();ctx.moveTo(x-w,98);ctx.lineTo(x-w-9,86);ctx.lineTo(x+w+9,86);ctx.lineTo(x+w,98);ctx.closePath();ctx.fill();
  ctx.fillStyle='#244850';ctx.fillRect(x-w-12,78,2*w+24,9);ctx.fillStyle='rgba(200,245,228,.4)';ctx.fillRect(x-w-12,78,2*w+24,1.4);
  ctx.fillStyle='#1a3a42';ctx.fillRect(x-w-5,396,2*w+10,8);ctx.fillStyle='#21444c';ctx.fillRect(x-w-9,404,2*w+18,20);ctx.fillStyle='rgba(200,245,228,.32)';ctx.fillRect(x-w-9,404,2*w+18,1.4)}
/* a mirror in an ogive frame, dark, cracked from a point */
function miroirFele(m,seed,warm){const r=mulberry(seed),P=ogive(m.x0,m.x1,m.y0+(m.x1-m.x0)*.9,m.y0,m.y1),cx=(m.x0+m.x1)/2,w=m.x1-m.x0;
  const F=new Path2D();F.addPath(P);F.closePath();
  const g=ctx.createLinearGradient(m.x0,m.y0,m.x1,m.y1);g.addColorStop(0,'#17383f');g.addColorStop(1,'#071a1e');ctx.fillStyle=g;ctx.fill(F);
  if(warm){const q=ctx.createLinearGradient(m.x0,m.y0,m.x1,m.y1);q.addColorStop(0,'rgba(255,190,100,.5)');q.addColorStop(1,'rgba(255,150,70,.12)');ctx.fillStyle=q;ctx.fill(F)}   // the lantern's warm reflection
  ctx.save();ctx.clip(F);ctx.fillStyle='rgba(160,225,210,.05)';ctx.fillRect(m.x0+w*.18,m.y0,w*.14,m.y1-m.y0);
  const ox=cx+(r()-.5)*w*.3,oy=(m.y0+m.y1)*.5;ctx.lineCap='round';
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2+r()*.5;let px=ox,py=oy;ctx.beginPath();ctx.moveTo(px,py);for(let k=0;k<3;k++){const l=w*(.25+r()*.4);px+=Math.cos(a+(r()-.5)*.6)*l;py+=Math.sin(a+(r()-.5)*.6)*l*1.3;ctx.lineTo(px,py)}
    ctx.strokeStyle='rgba(2,10,12,.7)';ctx.lineWidth=2.2;ctx.stroke();ctx.strokeStyle=warm?'rgba(255,224,170,.55)':'rgba(200,240,230,.3)';ctx.lineWidth=.9;ctx.save();ctx.translate(1,-.8);ctx.stroke();ctx.restore()}
  ctx.restore();ctx.strokeStyle='#0a1a1e';ctx.lineWidth=9;ctx.stroke(P);ctx.strokeStyle=warm?'rgba(230,170,100,.5)':'rgba(140,205,190,.4)';ctx.lineWidth=1.2;ctx.stroke(P)}
/* the staircase that climbs along the left wall: a solid mass of steps, treads lit by a thread of light */
/* the staircase: thin stone slabs set into the wall (one slab per step, a small corbel under each), nothing solid down to the floor: the wall shows between the steps.
   First flight from the floor near the Watcher, climbing left to the edge of the screen; a landing; second flight back to the right, lost in the shadow of the vault.
   STAIR flights: x0 / y0 first step, n steps, dx / dy per step, w slab length, fade = share of the opacity left on the last step, `cass` = broken steps (step: 1 half slab, 2 missing),
   rail = iron handrail (height above the treads, posts every `post` steps, `rompu` = spans that are broken, `tordu` = posts that lean). Looks only; darker than the Watcher. */
const STAIR={thick:5,cor:7,
  vols:[{x0:196,y0:418,n:8,dx:-22,dy:-19,w:28,fade:1,cass:{3:1,6:2},rail:{h:30,post:2,rompu:[1],tordu:[2]}},
        {x0:50,y0:244,n:11,dx:25,dy:-14,w:30,fade:.18,cass:{7:1},rail:{h:30,post:2,rompu:[3],tordu:[1,4]}}]};
function escalier(){const q=mulberry(91);
  STAIR.vols.forEach((F,fi)=>{const px=[],pts=[];
    for(let i=0;i<F.n;i++){const x=F.x0+i*F.dx,y=F.y0+i*F.dy,al=lerp(1,F.fade,i/(F.n-1)),c=F.cass[i];pts.push({x,y,al,c});if(c===2)continue;
      const w=c===1?F.w*.45:F.w;ctx.save();ctx.globalAlpha=al;
      // the shadow cast on the wall below the slab, then the corbel, then the slab with its lit top
      ctx.fillStyle='rgba(0,0,0,.4)';ctx.beginPath();ctx.moveTo(x-w/2,y+STAIR.thick);ctx.lineTo(x+w/2,y+STAIR.thick);ctx.lineTo(x+w/2+7,y+STAIR.thick+9);ctx.lineTo(x-w/2+7,y+STAIR.thick+9);ctx.closePath();ctx.fill();
      ctx.fillStyle='#2c2016';ctx.beginPath();ctx.moveTo(x-5,y+STAIR.thick);ctx.lineTo(x+5,y+STAIR.thick);ctx.lineTo(x+1,y+STAIR.thick+STAIR.cor);ctx.closePath();ctx.fill();
      ctx.fillStyle='#4e3d2c';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x+w/2,y);ctx.lineTo(x+w/2-(c===1?0:1),y+STAIR.thick);ctx.lineTo(x-w/2+(c===1?3:0),y+STAIR.thick+(c===1?3:0));ctx.lineTo(x-w/2,y+STAIR.thick);ctx.closePath();ctx.fill();
      ctx.fillStyle='rgba(255,196,120,.55)';ctx.fillRect(x-w/2,y-.5,w,1.8);ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-w/2,y+STAIR.thick-1.2,w,1.2);
      if(c===1){ctx.fillStyle='rgba(0,0,0,.5)';ctx.beginPath();ctx.moveTo(x+w/2,y);ctx.lineTo(x+w/2+4,y+2);ctx.lineTo(x+w/2+1,y+STAIR.thick);ctx.closePath();ctx.fill()}   // the broken end
      ctx.restore()}
    // the iron handrail: thin, posts every other step, twisted and broken in places
    const R=F.rail;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
    for(let i=0,k=0;i<F.n;i+=R.post,k++){const t=pts[i];if(!t||t.c===2)continue;const lean=R.tordu.includes(k)?(q()<.5?-1:1)*7:0;
      ctx.globalAlpha=t.al;ctx.strokeStyle='#0d0a08';ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(t.x,t.y);ctx.lineTo(t.x+lean,t.y-R.h);ctx.stroke();ctx.strokeStyle='#4a3022';ctx.lineWidth=1.2;ctx.stroke();t.top={x:t.x+lean,y:t.y-R.h}}
    const tops=pts.filter((t,i)=>i%R.post===0&&t.top);
    for(let k=0;k<tops.length-1;k++){if(R.rompu.includes(k))continue;const a=tops[k].top,b=tops[k+1].top,m={x:(a.x+b.x)/2+(q()-.5)*5,y:(a.y+b.y)/2+(q()-.5)*5};
      ctx.globalAlpha=tops[k].al;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(m.x,m.y,b.x,b.y);ctx.strokeStyle='#0d0a08';ctx.lineWidth=2.4;ctx.stroke();ctx.strokeStyle='#5a3a26';ctx.lineWidth=1.1;ctx.stroke();ctx.strokeStyle='rgba(255,190,120,.3)';ctx.lineWidth=.6;ctx.stroke()}
    for(const k of R.rompu){const a=tops[k]&&tops[k].top;if(!a)continue;ctx.globalAlpha=tops[k].al;ctx.strokeStyle='#4a3022';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(a.x+(F.dx>0?5:-5),a.y+7);ctx.stroke()}   // the rail ends in a hanging stub
    ctx.restore()})}
/* the fixed layer of the hall */
function mirFrame(){
  const G=424,OUV=OUV_P,r=mulberry(22),D=DECOR,V=D.vault;
  ctx.save();ctx.translate(MIR_DX,MIR_DY);
  // the great lit arch behind the Voice (unchanged): a cold light, the hall receding in the mirror, two glass planes
  ctx.save();ctx.clip(OUV);
  {const g=ctx.createLinearGradient(0,30,0,G);g.addColorStop(0,'#1c5a62');g.addColorStop(.4,'#4ea79e');g.addColorStop(.62,'#a6e3cc');g.addColorStop(1,'#2a7470');ctx.fillStyle=g}
  ctx.fillRect(-200,-100,1400,800);
  glow(MIR_MX,206,200,'rgba(220,255,238,1)',.8);
  for(let i=1;i<6;i++){const k=Math.pow(.76,i),w=250*k,top=226-188*k,base=226+176*k;ctx.strokeStyle=`rgba(8,48,56,${.55-i*.07})`;ctx.lineWidth=13*k;ctx.beginPath();ctx.moveTo(MIR_MX-w/2,base);ctx.lineTo(MIR_MX-w/2,226-60*k);ctx.quadraticCurveTo(MIR_MX-w/2,top+36*k,MIR_MX,top);ctx.quadraticCurveTo(MIR_MX+w/2,top+36*k,MIR_MX+w/2,226-60*k);ctx.lineTo(MIR_MX+w/2,base);ctx.stroke()}
  for(const[d,a]of[['M548 60L660 38L584 402L548 402Z',.12],['M742 60L804 140L718 402L690 402Z',.08]]){ctx.fillStyle=`rgba(235,255,248,${a})`;ctx.fill(new Path2D(d))}
  ctx.restore();
  // the stone: courses of sea rock, a wall with the lit arch cut through it, then a veil that keeps it dark
  const MUR=new Path2D('M-80 -10H1040V440H-80Z');MUR.addPath(OUV);
  {const g=ctx.createLinearGradient(0,0,0,G);g.addColorStop(0,'#0b1d24');g.addColorStop(.6,'#17343b');g.addColorStop(1,'#223f45');ctx.fillStyle=g}
  ctx.fill(MUR,'evenodd');
  ctx.save();ctx.clip(MUR,'evenodd');
  for(let y=6;y<G;y+=31){let x=-120-r()*60;while(x<W+120){const w=44+r()*58;ctx.fillStyle=`rgba(${r()<.5?'70,112,112':'2,8,12'},${.1+r()*.2})`;ctx.beginPath();ctx.roundRect(x+1.5,y+1.5,w-3,28,3);ctx.fill();x+=w}}
  for(let i=0;i<220;i++){const x=r()*W,y=r()*G;ctx.strokeStyle='rgba(79,150,120,.09)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+r()*3,y+14+r()*34);ctx.stroke()}
  // left of the hall, lit by the Watcher's lantern: ochre and brown stones, verdigris moss (own generator: the courses above keep their sequence)
  {const q=mulberry(61),c=ctx.createRadialGradient(250,310,10,250,310,360);c.addColorStop(0,'rgba(170,118,60,.5)');c.addColorStop(.6,'rgba(120,82,44,.26)');c.addColorStop(1,'rgba(90,60,34,0)');ctx.fillStyle=c;ctx.fillRect(-80,-10,700,450);
    for(let i=0;i<46;i++){const x=q()*560,y=60+q()*360,w=20+q()*34;ctx.fillStyle=`rgba(${q()<.5?'176,124,66':'110,76,44'},${.14+q()*.2})`;ctx.beginPath();ctx.roundRect(x,y,w,12+q()*8,2);ctx.fill()}
    for(let i=0;i<60;i++){const x=q()*470,y=130+q()*290;ctx.fillStyle=`rgba(80,168,138,${.14+q()*.2})`;ctx.beginPath();ctx.ellipse(x,y,3+q()*9,2+q()*5,0,0,Math.PI*2);ctx.fill()}}
  ctx.restore();
  // the voussoirs of the lit arch
  ctx.strokeStyle='#07141a';ctx.lineWidth=26;ctx.stroke(OUV);ctx.strokeStyle='#1d3a40';ctx.lineWidth=18;ctx.setLineDash([30,3]);ctx.stroke(OUV);ctx.setLineDash([]);
  ctx.strokeStyle='rgba(180,245,222,.6)';ctx.lineWidth=1.8;ctx.stroke(OUV);
  // the cracks of the great mirror
  ctx.save();ctx.clip(OUV);
  for(const d of['M722 120L700 164L710 200L682 238L690 292L668 330L672 402','M700 164L654 142L626 150L596 124L548 118','M710 200L752 222L804 214','M682 238L636 256L612 300L548 318','M690 292L736 318L750 360L792 402','M700 164L742 150L762 112L804 96']){
    const p=new Path2D(d);ctx.strokeStyle='rgba(4,30,36,.7)';ctx.lineWidth=2.4;ctx.stroke(p);ctx.save();ctx.translate(1.4,-1);ctx.strokeStyle='rgba(240,255,250,.55)';ctx.lineWidth=1;ctx.stroke(p);ctx.restore()}
  ctx.restore();
  ctx.fillStyle='#0b1b21';ctx.fill(new Path2D(`M526 ${G}L538 ${G-22}H814L826 ${G}Z`));ctx.fillStyle='rgba(180,245,222,.35)';ctx.fillRect(538,G-23,276,1.6);
  ctx.restore();
  // ---- the new decor, in game x (the mockup shift is undone), y in mockup units ----
  ctx.save();ctx.translate(0,MIR_DY);
  // the vault in depth between the two pillars: a dark alcove, two nested arches
  {const x0=D.pil[0]+D.pw,x1=D.pil[1]-D.pw,al=new Path2D(`M${x0} 404V${V.spring}Q${x0} ${(V.spring+V.y0)/2} ${V.cx} ${V.y0}Q${x1} ${(V.spring+V.y0)/2} ${x1} ${V.spring}V404Z`);
    const g=ctx.createLinearGradient(0,V.y0,0,404);g.addColorStop(0,'#0b1d22');g.addColorStop(.7,'#16313a');g.addColorStop(1,'#2a4a4c');ctx.fillStyle=g;ctx.fill(al);
    ctx.save();ctx.clip(al);{const q=mulberry(77);for(let y=V.y0;y<404;y+=24){let x=x0-20-q()*30;while(x<x1){const w=30+q()*40;ctx.fillStyle=`rgba(${q()<.5?'110,150,140':'4,14,18'},${.1+q()*.18})`;ctx.beginPath();ctx.roundRect(x+1,y+1,w-2,22,2);ctx.fill();x+=w}}}
    ctx.fillStyle='rgba(130,200,185,.07)';ctx.fillRect(x0,330,x1-x0,74);ctx.restore();
    const ix0=x0+22,ix1=x1-22,inner=ogive(ix0,ix1,V.in1,V.in0,404);ctx.save();ctx.clip(al);
    ctx.fillStyle='rgba(2,10,14,.34)';ctx.fill(new Path2D(`M${ix0} 404V${V.in1}Q${ix0} ${(V.in1+V.in0)/2} ${V.cx} ${V.in0}Q${ix1} ${(V.in1+V.in0)/2} ${ix1} ${V.in1}V404Z`));
    ctx.strokeStyle='#0d2228';ctx.lineWidth=10;ctx.stroke(inner);ctx.strokeStyle='rgba(150,215,198,.36)';ctx.lineWidth=1.2;ctx.stroke(inner);ctx.restore();
    const outer=ogive(x0,x1,V.spring,V.y0,404);ctx.strokeStyle='#14303a';ctx.lineWidth=12;ctx.stroke(outer);ctx.strokeStyle='rgba(160,225,208,.4)';ctx.lineWidth=1.3;ctx.stroke(outer)}
  D.pil.forEach(pilier);
  escalier();
  miroirFele(D.mir,41,1);miroirFele(D.mir2,43,0);
  // the beam and the supports of the winch (the wheel itself is live)
  {const B=D.beam,W0=WINCH;ctx.fillStyle='#1a110d';ctx.fillRect(B.x0,B.y0,B.x1-B.x0,B.y1-B.y0);ctx.fillStyle='rgba(255,190,130,.12)';ctx.fillRect(B.x0,B.y0,B.x1-B.x0,1.4);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(B.x0,B.y1-3,B.x1-B.x0,3);
    ctx.fillStyle='#0b0706';for(const sx of[B.x0+22,W0.x-52,W0.x+52,B.x1-22])ctx.fillRect(sx-4,B.y0-1,8,B.y1-B.y0+2);
    ctx.fillStyle='#1a110d';for(const sx of[W0.x-42,W0.x+42])ctx.fillRect(sx-5,B.y1,10,W0.y-B.y1+6);
    ctx.fillStyle='#0b0706';ctx.fillRect(W0.x-47,W0.y-4,94,8);ctx.fillStyle='rgba(200,150,110,.2)';ctx.fillRect(W0.x-47,W0.y-4,94,1.2)}
  // debris on the floor: planks and stones, kept low
  for(const[x,s,a]of D.deb){ctx.save();ctx.translate(x,424-s*.4);ctx.rotate(a*.12);ctx.fillStyle='#3a2a20';ctx.beginPath();ctx.moveTo(-s*2.4,s*.6);ctx.lineTo(-s*1.6,-s*.9);ctx.lineTo(s*.4,-s*1.1);ctx.lineTo(s*2.2,s*.2);ctx.lineTo(s*1.6,s*.8);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(214,124,70,.55)';ctx.fillRect(-s*1.6,-s*.9,s*2,1.4);ctx.restore()}
  // the large warm halo of the Watcher's lantern on the wall (amber, fixed): stairs, stones, the mirror and the left pillar catch it
  {ctx.save();ctx.globalCompositeOperation='screen';ctx.translate(262,318);ctx.scale(1,.8);const h=ctx.createRadialGradient(0,0,0,0,0,330);h.addColorStop(0,'rgba(255,176,80,.5)');h.addColorStop(.4,'rgba(230,140,60,.26)');h.addColorStop(1,'rgba(200,110,40,0)');ctx.fillStyle=h;ctx.fillRect(-330,-330,660,660);ctx.restore()}
  // the fringe of the vault: very dark falls of stone along the top of the screen
  ctx.fillStyle='#050f13';ctx.fill(new Path2D('M-80 -10H1040V46Q900 34 862 82Q830 26 676 8Q520 26 496 110Q462 32 384 78Q340 22 212 86Q170 30 40 92Q20 52 -80 58Z'));
  ctx.restore()}
/* ---- live: the winch, the ropes, the drips (sprites made once, moved each frame) ---- */
const vspr=(id,w,h,fn)=>DA2.plane('p2','vue'+id,SC,()=>bgCache(w,h,fn,{k:SC}));
function wheelSprite(){const R=WINCH.r,w=2*R+14;return vspr('wheel',w,w,()=>{ctx.translate(w/2,w/2);
  ctx.strokeStyle='#0a0605';ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.stroke();ctx.strokeStyle='#2a1a12';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='rgba(220,160,110,.22)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(0,0,R-1.5,Math.PI*1.1,Math.PI*1.7);ctx.stroke();
  ctx.lineCap='round';for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.strokeStyle='#0a0605';ctx.lineWidth=6.5;ctx.beginPath();ctx.moveTo(Math.cos(a)*8,Math.sin(a)*8);ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R);ctx.stroke();ctx.strokeStyle='#2a1a12';ctx.lineWidth=3.6;ctx.stroke()}
  ctx.fillStyle='#0a0605';ctx.beginPath();ctx.arc(0,0,WINCH.drum+2,0,Math.PI*2);ctx.fill();ctx.fillStyle='#3a2416';ctx.beginPath();ctx.arc(0,0,WINCH.drum-1,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1.4;for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(0,0,WINCH.drum-3-i*3,0,Math.PI*2);ctx.stroke()}ctx.fillStyle='#120a07';ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fill()})}
/* state of the winch: the jolt of the big attacks (rise of S.shake, like the bells), progress of the opening (S.hatchPre: the wheel turns and the chains tauten; S.hatchK: the leaves lift) */
const TRE={sh:0,amp:0,t:null,j:0,vib:0,taut:0,ang:0};
function winchState(){const Z=WINCH,dt=TRE.t==null?0:clamp(rt-TRE.t,0,.1);TRE.t=rt;
  const sh=S.shake||0,d=sh-TRE.sh;TRE.sh=sh;if(d>Z.min)TRE.amp=Math.min(1,TRE.amp+d/Z.full);TRE.amp*=Math.pow(.02,dt/Z.decay);
  const pre=S.hatchPre||0,k=S.hatchK||0;TRE.j=Math.sin(rt*38)*TRE.amp*Z.jolt;TRE.vib=TRE.amp*Z.vib;
  TRE.taut=Math.min(1,.3+.7*pre);TRE.ang=2*Math.PI*Z.turns*(.35*pre+.65*k)}
/* a chain from the drum (a) to a point of a leaf (b): slack at rest, taut when the winch turns, it vibrates after a big attack; links = a dashed stroke */
function winchChain(ax,ay,bx,by,side){const Z=WINCH,sag=Z.sag*(1-TRE.taut),mx=(ax+bx)/2+Math.sin(rt*31+side*2)*TRE.vib,my=(ay+by)/2+sag;
  ctx.save();ctx.lineCap='butt';ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo(mx,my,bx,by);ctx.strokeStyle='#0a0605';ctx.lineWidth=5.2;ctx.setLineDash([]);ctx.stroke();
  ctx.setLineDash([5,3.5]);ctx.strokeStyle='#4a2e1c';ctx.lineWidth=3.2;ctx.stroke();ctx.strokeStyle='rgba(220,160,110,.28)';ctx.lineWidth=1;ctx.stroke();ctx.restore()}
function salleVie(){winchState();const Z=WINCH,y=MIR_DY;
  // ropes: they hang from the vault and sway slowly
  ctx.save();ctx.lineCap='round';for(const[x,l,per,am]of ROPES){const s=Math.sin(rt*2*Math.PI/per+x)*am,y0=y+(x===420?112:78);
    ctx.beginPath();ctx.moveTo(x,y0);ctx.quadraticCurveTo(x+s*.35,y0+l*.55,x+s,y0+l);ctx.strokeStyle='#120804';ctx.lineWidth=4.2;ctx.stroke();ctx.strokeStyle='#8a4a26';ctx.lineWidth=2.4;ctx.stroke();ctx.strokeStyle='rgba(235,150,90,.45)';ctx.lineWidth=.8;ctx.stroke()}ctx.restore();
  // drips: a drop falls, a ring opens on the water
  for(const[x,per]of HALL_DRIPS){const u=(rt+x*.013)%per,f=u/HALL_DRIP.fall;
    if(f<1)ell(x,50+y+f*f*(GY-y-50),1.3,3,'rgba(170,235,230,.32)');
    else{const q=(u-HALL_DRIP.fall)/HALL_DRIP.ring;if(q<1){ctx.strokeStyle=`rgba(190,240,232,${.3*(1-q)})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.ellipse(x,GY+4,3+16*q,1+3.5*q,0,0,Math.PI*2);ctx.stroke()}}}
  // the wheel of the winch: turns with the opening, jolts at the big attacks
  const c=wheelSprite();ctx.save();ctx.translate(Z.x,Z.y+y+TRE.j);ctx.rotate(TRE.ang+TRE.amp*Math.sin(rt*29)*.03);ctx.drawImage(c,-c.width/SC/2,-c.height/SC/2,c.width/SC,c.height/SC);ctx.restore()}
/* the mist of the mirror hall: it drifts low on the water */
function mirMist(b){for(const m of b.b){ctx.save();ctx.translate(m.px+Math.sin(rt*.9+m.ph)*20,b.y+MIR_DY+m.py);ctx.scale(m.w,b.h*.6);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(140,214,198,${b.a})`);g.addColorStop(1,'rgba(140,214,198,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();ctx.restore()}}
/* the flooded floor of the mockup (its slabs and streaks); the reflection of the frame is laid on it by mirrorFloor */
function mirFloor(){const G=424;ctx.save();ctx.translate(0,MIR_DY);
  ctx.fillStyle='#061418';ctx.fillRect(0,G,W,H-G);
  let g=ctx.createLinearGradient(0,G,0,H);g.addColorStop(0,'rgba(13,71,80,.15)');g.addColorStop(1,'rgba(2,8,10,.82)');ctx.fillStyle=g;ctx.fillRect(0,G,W,H-G);
  ctx.strokeStyle='rgba(2,6,9,.4)';ctx.lineWidth=1.4;for(let x=-480;x<W+480;x+=88){ctx.beginPath();ctx.moveTo(W/2+(x-W/2)*.6,G);ctx.lineTo(x+(x-W/2)*.5,H);ctx.stroke()}
  for(const y of[G+16,G+40,G+76]){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
  const r=mulberry(17);ctx.save();ctx.globalCompositeOperation='screen';
  for(let i=0;i<110;i++){const y=G+3+r()*r()*(H-G),x=MIR_CX+(r()-.5)*(280+(y-G)*2);ctx.strokeStyle=`rgba(130,230,206,${.06+r()*.22})`;ctx.lineWidth=1+r();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+12+r()*44,y);ctx.stroke()}
  ctx.restore();ctx.fillStyle='rgba(200,250,236,.4)';ctx.fillRect(0,G,W,1.4);ctx.restore()}
function bg2(){
  let g;
  bgLayer('2a',0,GY+2,mirFrame);
  salleVie();   // winch, ropes, drips (live)
  for(const b of MIR_MIST)if(b.y<400)mirMist(b);
  // floating mirror shards (same positions as the shard rain)
  roomTick();   // the hall closes in (36-boss-hollow-voice.js): the mirrors count the rages
  for(const [si,s] of SHARDS.entries()){if(S.shardGone&&S.shardGone[si]>gt)continue;const dk=false,ra=roomShard(si)*(S.reA>0&&behindClone(s.x,s.y)?1-.85*S.reA:1);if(ra<=0)continue;const cv=S.cine&&S.phase===2?CV.shard(si):null;   // cinematics of phase I (53-cine-voix.js): the mirrors light up, then go out one by one
    ctx.save();ctx.globalAlpha*=ra*(cv?1-CINE_V.die.off*cv.off:1);ctx.translate(s.x+Math.sin(rt*.4+s.o)*12,s.y+Math.cos(rt*.5+s.o)*8);ctx.rotate(s.r+rt*s.v);
    g=s.g||(s.g=ctx.createLinearGradient(-s.s,-s.s,s.s,s.s),s.g.addColorStop(0,'rgba(225,248,245,.19)'),s.g.addColorStop(.5,'rgba(100,170,170,.05)'),s.g.addColorStop(1,'rgba(225,248,245,.14)'),s.g);
    ctx.fillStyle=dk?'#05030a':g;ctx.beginPath();ctx.moveTo(0,-s.s);ctx.lineTo(s.s*.6,0);ctx.lineTo(s.s*.1,s.s*.8);ctx.lineTo(-s.s*.5,s.s*.1);ctx.closePath();ctx.fill();
    ctx.strokeStyle=dk?'rgba(120,100,160,.35)':'rgba(235,252,250,.22)';ctx.lineWidth=1;ctx.stroke();roomCrack(si,s.s);if(cv)CV.shardLit(s.s,cv);ctx.restore()}
  // the flooded floor, then the mist over the water
  bgLayer('2c',GY-4,H,mirFloor);
  for(const b of MIR_MIST)if(b.y>=400)mirMist(b);
  drawHatch(S.hatchK||0);
}
/* the water of the mirror hall reflects what stands above it (copied from the frame itself, flipped and squashed) */
const MIRROR={src:220,a:.42};
function mirrorFloor(){
  const c=ctx.canvas,sc=c.width/W,h=MIRROR.src;
  ctx.save();ctx.beginPath();ctx.rect(0,GY,W,H-GY);ctx.clip();
  if(!(S.lagRef&&CV.lagWater(MIRROR.a))){ctx.save();ctx.globalAlpha=MIRROR.a;ctx.translate(0,GY);ctx.scale(1,-.5);try{ctx.drawImage(c,0,Math.round((GY-h)*sc),c.width,Math.round(h*sc),0,-h,W,h)}catch(e){}ctx.restore()}   // entry of phase I: the water shows the keeper late (CV.lagWater)
  
  const g=ctx.createLinearGradient(0,GY,0,H);g.addColorStop(0,'rgba(20,80,82,.18)');g.addColorStop(1,'rgba(2,8,9,.75)');ctx.fillStyle=g;ctx.fillRect(0,GY,W,H-GY);
  ctx.strokeStyle='rgba(170,240,230,.10)';ctx.lineWidth=1;for(let i=0;i<9;i++){const y=GY+5+i*i*1.3,o=Math.sin(rt*1.2+i)*20;ctx.beginPath();ctx.moveTo(-20+o,y);ctx.lineTo(W+20+o,y);ctx.stroke()}
  voiceStretch();
  ctx.restore();
  ctx.strokeStyle='rgba(205,250,245,.35)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(0,GY+.5);ctx.lineTo(W,GY+.5);ctx.stroke();
}

/* Phase III · the reefs at night: low clouds, the open sea, black reef rock with foam and spray */
const R4=mulberry(44),FARROCK=[...Array(6)].map(()=>({x:R4()*W,w:20+R4()*50,h:6+R4()*16}));
/* the moon over the wreck (end of phase II) and the reefs (phase III) */
const MOON={x:720,y:78,r:26};
/* wrecks on the reef (x, keel y, scale, tilt) */
/* the lanternless staff in its heap of debris (phase III): heap centre x, top offset dx, visible height h */
const STAFF={x:150,dx:8,h:58};
const WRECKS=[[200,GY-34,.7,.08],[470,GY-22,.5,-.12]];
function wreck(x,y,s,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);ctx.fillStyle='#070b0c';ctx.beginPath();ctx.moveTo(-90,-30);ctx.quadraticCurveTo(-40,10,60,0);ctx.lineTo(96,-38);ctx.lineTo(80,-36);ctx.quadraticCurveTo(0,-14,-80,-40);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#070b0c';ctx.lineWidth=5;for(let i=0;i<5;i++){const xx=-60+i*28;ctx.beginPath();ctx.moveTo(xx,-14);ctx.quadraticCurveTo(xx-6,-50,xx+4,-70+i*4);ctx.stroke()}ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(10,-20);ctx.lineTo(24,-130);ctx.stroke();ctx.restore()}
const MIDROCK=[[0,GY-34,150,30],[120,GY-20,140,18],[330,GY-26,120,22],[470,GY-14,160,12],[880,GY-30,120,26]];
function reefRock(x,y,w,h,seed){const R=mulberry(seed);ctx.beginPath();ctx.moveTo(x-w/2,y+h);for(let i=0;i<=8;i++){const t=i/8;ctx.lineTo(x-w/2+t*w,y+h-Math.sin(Math.PI*t)*h*(.6+R()*.6))}ctx.closePath();ctx.fill()}
/* phase III: the same hull as the end of phase II (hullSky), now open to the night. Everything here is a number in HULL:
   ribs = [foot x, side (1 = leans right), height of the broken top, thickness], mast = foot, lean, height, sail tear,
   decks = [x, width] of plank decks on the reef floor, spikes = reef points between them (x, height),
   floats = planks and the barrel on the water (x, y on the sea, tilt, length; barrel: kind 'b'), bob = sway of the floating pieces */
const HULL={ribs:[[18,1,250,20],[96,1,210,16],[168,1,150,12],[952,-1,260,20],[880,-1,200,14]],
  mast:{x:470,lean:.22,h:230,w:9,sail:[.34,.9]},
  decks:[[0,150,26],[300,120,16],[560,90,12],[880,80,18]],spikes:[[168,14],[196,22],[222,12],[430,16],[458,26],[490,12],[672,14],[700,22],[800,12],[836,20]],
  floats:[[330,332,.06,46,'p'],[420,352,-.08,36,'p'],[610,338,.1,50,'p'],[700,358,0,0,'b'],[860,336,-.05,40,'p']],bob:{a:3,v:.9}};
function hullRuin(){
  const H3=HULL;ctx.lineCap='round';
  // the ribs of the hull: an arch at each side, broken at the top
  for(const [x,d,h,w] of H3.ribs){const tx=x+d*70,ty=GY-h;ctx.strokeStyle='#0a0705';ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,GY+4);ctx.quadraticCurveTo(x-d*18,GY-h*.62,tx,ty);ctx.stroke();
    ctx.strokeStyle='rgba(150,120,90,.12)';ctx.lineWidth=Math.max(2,w*.15);ctx.beginPath();ctx.moveTo(x+d*5,GY+4);ctx.quadraticCurveTo(x-d*13,GY-h*.62,tx+d*3,ty+3);ctx.stroke();
    // the splintered end
    ctx.strokeStyle='#0a0705';ctx.lineWidth=Math.max(2,w*.3);ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx+d*5,ty-16);ctx.moveTo(tx-d*3,ty+2);ctx.lineTo(tx-d*2,ty-12);ctx.stroke()}
  // the broken mast, leaning, its torn sail
  {const M=H3.mast,tx=M.x+Math.sin(M.lean)*M.h,ty=GY-Math.cos(M.lean)*M.h;ctx.strokeStyle='#120d09';ctx.lineWidth=M.w;ctx.beginPath();ctx.moveTo(M.x,GY+2);ctx.lineTo(tx,ty);ctx.stroke();
   ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx+10,ty-14);ctx.moveTo(tx-2,ty+3);ctx.lineTo(tx-9,ty-9);ctx.stroke();
   const sx=M.x+Math.sin(M.lean)*M.h*M.sail[0],sy=GY-Math.cos(M.lean)*M.h*M.sail[0],sx2=M.x+Math.sin(M.lean)*M.h*M.sail[1],sy2=GY-Math.cos(M.lean)*M.h*M.sail[1],sw=Math.sin(rt*.8)*5;
   ctx.fillStyle='rgba(30,36,38,.82)';ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx2,sy2);ctx.quadraticCurveTo(sx2+34+sw,(sy+sy2)/2-6,sx2+50+sw*1.4,sy2+40);ctx.lineTo(sx2+36+sw,sy2+34);ctx.lineTo(sx2+30+sw,sy2+58);ctx.lineTo(sx2+14+sw*.6,sy2+44);ctx.lineTo(sx+22+sw*.4,sy+70);ctx.lineTo(sx+8,sy+62);ctx.closePath();ctx.fill();
   ctx.strokeStyle='rgba(150,170,175,.14)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(sx2+50+sw*1.4,sy2+40);ctx.stroke()}
  // the plank decks lying on the reef, reef points between them
  ctx.fillStyle='#050809';for(const [x,h] of H3.spikes){ctx.beginPath();ctx.moveTo(x-9,GY+2);ctx.lineTo(x-2,GY+2-h);ctx.lineTo(x+9,GY+2);ctx.closePath();ctx.fill()}
  for(const [x,w,t] of H3.decks){ctx.fillStyle='#120d09';ctx.fillRect(x,GY-t,w,t*.5);ctx.fillStyle='#0a0705';ctx.fillRect(x,GY-t*.5,w,t*.5+3);
    ctx.strokeStyle='rgba(150,120,90,.14)';ctx.lineWidth=1;ctx.beginPath();for(let k=1;k*22<w;k++){ctx.moveTo(x+k*22,GY-t);ctx.lineTo(x+k*22,GY+3)}ctx.moveTo(x,GY-t*.5);ctx.lineTo(x+w,GY-t*.5);ctx.stroke()}
}
/* planks and a barrel afloat on the open sea behind the fight */
function floatDebris(){
  for(const [x,y,a,l,k] of HULL.floats){const dy=Math.sin(rt*HULL.bob.v+x*.03)*HULL.bob.a;ctx.save();ctx.translate(x,y+dy);ctx.rotate(a+Math.sin(rt*HULL.bob.v+x)*.03);ctx.fillStyle='#0c0907';
    if(k==='b'){ctx.beginPath();ctx.ellipse(0,0,14,11,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='rgba(150,120,90,.25)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-13,-4);ctx.lineTo(13,-4);ctx.moveTo(-13,4);ctx.lineTo(13,4);ctx.stroke()}
    else{ctx.fillRect(-l/2,-3,l,6);ctx.fillRect(-l/3,3,l*.5,4)}
    ctx.strokeStyle='rgba(200,235,230,.18)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,5,(k==='b'?18:l*.6),2.5,0,0,Math.PI*2);ctx.stroke();ctx.restore()}
}
/* le bâton sans sa lanterne, planté dans un tas de débris à gauche (phase III) : dessiné partout où le décor n'est pas celui du combat */
function staffHeap(){
  {const S0=STAFF;ctx.lineCap='round';ctx.strokeStyle='#3a2a1a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(S0.x,GY-18);ctx.lineTo(S0.x+S0.dx,GY-18-S0.h);ctx.stroke();
   const tx=S0.x+S0.dx,ty=GY-18-S0.h;ctx.strokeStyle='#2a3238';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx-4,ty-12);ctx.moveTo(tx,ty);ctx.lineTo(tx+7,ty-10);ctx.stroke();
   const sw=Math.sin(rt*1.1)*.15;ctx.save();ctx.translate(tx+2,ty+4);ctx.rotate(sw);ctx.strokeStyle='#2a3238';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,6);ctx.stroke();
   ctx.fillStyle=BRONZE_STAFF||(BRONZE_STAFF=bronze(-5,5));ctx.beginPath();ctx.moveTo(-5,15);ctx.quadraticCurveTo(-4,6,0,6);ctx.quadraticCurveTo(4,6,5,15);ctx.closePath();ctx.fill();ctx.restore();
   ctx.fillStyle='#0a0705';ctx.beginPath();ctx.moveTo(S0.x-46,GY+2);ctx.lineTo(S0.x-30,GY-14);ctx.lineTo(S0.x-8,GY-22);ctx.lineTo(S0.x+12,GY-26);ctx.lineTo(S0.x+34,GY-12);ctx.lineTo(S0.x+52,GY+2);ctx.closePath();ctx.fill();
   ctx.fillStyle='#16100b';ctx.save();ctx.translate(S0.x-14,GY-18);ctx.rotate(-.35);ctx.fillRect(-22,-3,44,6);ctx.restore();ctx.save();ctx.translate(S0.x+20,GY-14);ctx.rotate(.5);ctx.fillRect(-16,-3,32,5);ctx.restore()}
}
function bg3(){
  if(P3DA.ok()||P4DA.ok()){P3DA.decor();return}   // combats des formes I et II : décor A19 avec son bâton (41-beacon-da.js)
  P3DA.decor(true);staffHeap();return   // cinématiques, cartes, forme 2 : décor A19, bâton de l'ancienne Veilleure à sa place d'origine
  bgLayer('3a',0,300,()=>{const g=ctx.createLinearGradient(0,0,0,300);g.addColorStop(0,'#02060a');g.addColorStop(1,'#0a2228');ctx.fillStyle=g;ctx.fillRect(0,0,W,300)});
  for(const s of STARS){if(s.y>200)continue;ctx.globalAlpha=.15+.2*Math.sin(rt*1.5+s.o);ctx.fillStyle='#e8f6f2';ctx.fillRect(s.x,s.y,s.r,s.r)}ctx.globalAlpha=1;
  // the moon that lit the King at the end of phase II
  bgLayer('3b',0,190,()=>{glow(MOON.x-120,MOON.y-10,110,'rgba(220,235,255,.8)',.3);ell(MOON.x-120,MOON.y-10,MOON.r*.8,MOON.r*.8,'rgba(225,235,242,.85)')});
  // low clouds (a sprite per band while the frame is not zoomed; the same gradient drawn live otherwise)
  const live=!bgOK();
  for(let b=0;b<3;b++){const spr=live?null:cloudSprite(b);for(let i=0;i<6;i++){const x=((i*210+rt*(4+b*3)+b*90)%(W+300))-150,y=40+b*55+Math.sin(i+b)*12;
    if(spr)ctx.drawImage(spr,x-172,y-42,spr.width/SC,spr.height/SC);
    else{const cg=ctx.createRadialGradient(x,y,10,x,y,170);cg.addColorStop(0,`rgba(${18+b*6},${36+b*8},${42+b*8},.75)`);cg.addColorStop(1,'rgba(10,30,36,0)');ctx.fillStyle=cg;ctx.beginPath();ctx.ellipse(x,y,170,40,0,0,Math.PI*2);ctx.fill()}}}
  // the open sea
  bgLayer('3c',250,GY+3,()=>{const g=ctx.createLinearGradient(0,300,0,GY);g.addColorStop(0,'#0c2c31');g.addColorStop(1,'#051418');ctx.fillStyle=g;ctx.fillRect(0,300,W,GY-300+2);
    ctx.fillStyle='#03090b';FARROCK.forEach((r,i)=>reefRock(r.x+r.w/2,300-r.h,r.w,r.h+1,80+i))});
  ctx.strokeStyle='rgba(140,230,220,.12)';ctx.lineWidth=1.2;for(let i=0;i<9;i++){const y=304+i*i*1.6,ph=rt*.6+i;ctx.beginPath();for(let x=0;x<=W;x+=30){const yy=y+Math.sin(x*.02+ph)*(1+i*.4);x?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.stroke()}
  // rocks of the reef behind the fight, the ships the sea took, asleep on the reef
  bgLayer('3d',GY-170,GY+8,()=>{ctx.fillStyle='#060c0e';MIDROCK.forEach((r,i)=>reefRock(r[0]+r[2]/2,r[1],r[2],r[3],60+i));
    for(const [x,y,s,a] of WRECKS)wreck(x,y,s,a)});
  floatDebris();
  for(let i=0;i<5;i++){const r=MIDROCK[i],k=(rt*.35+i*.23)%1;ctx.strokeStyle=`rgba(220,245,240,${.35*(1-k)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(r[0]+r[2]/2,r[1]+r[3],r[2]*.5*(.8+k*.4),3+k*4,0,Math.PI,0);ctx.stroke()}
  // the reef floor: wet black rock, crevices, foam pools, the mooring rocks
  bgLayer('3e',GY-44,H,()=>{
    const g=ctx.createLinearGradient(0,GY-20,0,H);g.addColorStop(0,'#101a1d');g.addColorStop(.3,'#0a1114');g.addColorStop(1,'#030607');ctx.fillStyle=g;ctx.fillRect(0,GY-6,W,H-GY+6);
    ctx.fillStyle='#0b1315';reefRock(590,GY-14,90,16,71);reefRock(945,GY-14,90,16,72);
    ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=2;for(const c of CRACKS){ctx.beginPath();c.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}});
  for(const c of CRACKS){const p=c[2];ell(p[0],p[1],18,3,`rgba(160,230,220,${.08+.05*Math.sin(rt+p[0])})`)}
  ctx.strokeStyle='rgba(150,235,225,.28)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(0,GY-6);ctx.lineTo(W,GY-6);ctx.stroke();
  // a Watcher's staff without its lantern, planted in a heap of debris on the left: only its upper half shows, its small bell
  staffHeap();
  hullRuin();
  // surf breaking at the front edge, spray in the wind
  for(let i=0;i<4;i++){const k=(rt*.25+i*.25)%1,y=H-6-k*18;ctx.strokeStyle=`rgba(225,245,240,${.3*Math.sin(Math.PI*k)})`;ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=W;x+=40){const yy=y+Math.sin(x*.03+i*2+rt)*3;x?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.stroke()}
  ctx.fillStyle='rgba(225,245,240,.55)';for(const s of SPRAY){const y=H-((s.y*.5+rt*s.v)%(H*.55)),x=(s.x+rt*s.v*.8+Math.sin(rt+s.d)*10)%W;ctx.globalAlpha=clamp((y-H*.45)/80,0,1)*.7;ctx.fillRect(x,y,1.6,1.6)}ctx.globalAlpha=1;
}
let BRONZE_STAFF=null;

