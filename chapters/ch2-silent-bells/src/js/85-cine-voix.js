/* ---------- la Voix en scène : la salle et l'eau ----------
   Les miroirs de la salle (allumés à l'entrée, éteints un à un à la défaite) et le reflet en retard, où l'eau montre la gardienne qu'elle était.
   Les scènes : 86-cine-voix-entree.js et 86-cine-voix-mort.js. */
const CV=(()=>{
const TAU=Math.PI*2,sg=(t,a,d)=>clamp((t-a)/d,0,1),P2=d=>new Path2D(d);
function gl(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
/* the mirrors of the hall: lit state of mirror `si` during a cinematic of phase I (read by bg2): `on` = glow, `off` = how far it went out (0 -> 1) */
function shard(si){const c=S.cine;if(!c||S.phase!==2)return null;const t=gt-c.t0;
  if(c.k==='in')return EV.eclaire(si,t);
  const o=CINE_V.die.order.indexOf(si),m=sg(t,MV.PRE+MV.VZ.miroirs[0]+(o<0?si:o)*MV.VZ.miroirs[1],CINE_V.die.d);return{on:1-m,off:m}}
/* laid inside bg2 on a mirror already translated / rotated to its centre (size s) */
function shardLit(s,st){const c=ctx,on=st.on,off=st.off;if(st.u!=null)EV.passante(s,st);RPR.lanterne(s,on,off,gl)}
/* ---- the water shows the keeper late (entry, defeat): a clean copy of the hall behind the Voice + the keeper and her / his lantern, reflected in place of the Voice ---- */
const BAND=400,SRC=220,LAG_A=.95;   // LAG_A: opacity of the late reflection (the maquette's water: .62 -> .95)
let snap=null,keep=null;
/* le bas de la robe de la Voix, tel qu'il vient d'être dessiné : le reflet se pose juste dessous */
const pied=()=>voVu(0,'pied');
/* called at the start of cineBoss, before the Voice and the Watcher are drawn: the hall alone, then the keeper laid on it */
function lagSnap(t,vp){const k=(S.cine.k==='out'?MV:EV).reflet(S.cine.k==='out'?t+MV.PRE:t);S.lagRef=null;if(k<=0)return;
  const cv=ctx.canvas,sc=cv.width/W,x0=Math.round(vp.x-BAND/2);
  const nw=Math.ceil(BAND*sc);if(!snap||snap.width!==nw){snap=LB.cacheLayer(BAND,SRC,()=>{},{k:sc});keep=LB.cacheLayer(BAND,SRC,()=>{},{k:sc})}   // (LB.cacheLayer: the page's one canvas factory)
  const w=snap.width,h=snap.height;
  const s=snap.getContext('2d');s.setTransform(1,0,0,1,0,0);s.clearRect(0,0,w,h);
  try{s.drawImage(cv,Math.round(((x0-VUE.x)*VUE.z+W/2+(LB.ailes.E||0))*sc),Math.round(((GY-SRC-VUE.y)*VUE.z+H/2)*sc),w*VUE.z,h*VUE.z,0,0,w,h)}catch(e){return}
  /* les bords de la bande se fondent dans le reflet vivant */s.save();s.globalCompositeOperation='destination-in';const bo=s.createLinearGradient(0,0,w,0);for(const[a,o]of[[0,0],[.1,1],[.9,1],[1,0]])bo.addColorStop(a,`rgba(0,0,0,${o})`);s.fillStyle=bo;s.fillRect(0,0,w,h);s.restore();
  /* the keeper: the little girl of the rampart grown up (GARD, 85-cine-gardienne.js), with the gesture of the Voice, lightly tinted by the water */
  const q=keep.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,w,h);q.setTransform(sc,0,0,sc,-x0*sc,-(GY-SRC)*sc);
  const xh=x0+BAND/2,G=S.cine.k==='out'?MV.geste(t+MV.PRE):EV.geste(t);GARD.dessine(q,xh,GY-2,.74,.97,Object.assign({t:rt},G));   /* .74 : l'eau écrase la hauteur de moitié, elle garde ses proportions */
  q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(96,214,204,.2)';q.fillRect(0,0,w,h);q.restore();
  const lx=xh+(G.sol?33:19),ly=GY+(G.sol?5:21);   /* sa lanterne, dans l'eau */
  S.lagRef={keep,img:snap,x0,w:BAND,h:SRC,k,lx,ly,t}}
/* inside mirrorFloor (already clipped to the water, transform = the reflection): draws the lagging band over the live reflection */
function lagWater(a){const L=S.lagRef;if(!L)return false;const c=ctx.canvas,sc=c.width/W,h=SRC,E=LB.ailes.E||0;   /* E : ailes (LB.ailes) */
  ctx.save();ctx.beginPath();ctx.rect(-E,GY,W+2*E,H-GY);ctx.rect(L.x0,GY,L.w,H-GY);ctx.clip('evenodd');
  ctx.globalAlpha=a;ctx.translate(0,GY);ctx.scale(1,-.5);try{ctx.drawImage(c,0,Math.round(((GY-h-VUE.y)*VUE.z+H/2)*sc),LB.ailes.rw(c),Math.round(h*VUE.z*sc),VUE.x-(W/2+E)/VUE.z,-h,(W+2*E)/VUE.z,h)}catch(e){}ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(L.x0,GY,L.w,H-GY);ctx.clip();
  ctx.translate(0,GY);ctx.scale(1,-.5);ctx.globalAlpha=a;try{ctx.drawImage(c,Math.round(((L.x0-VUE.x)*VUE.z+W/2+E)*sc),Math.round(((GY-h-VUE.y)*VUE.z+H/2)*sc),Math.round(L.w*VUE.z*sc),Math.round(h*VUE.z*sc),L.x0,-h,L.w,h)}catch(e){}
  ctx.globalAlpha=LAG_A*L.k;ctx.drawImage(L.img,0,0,L.img.width,L.img.height,L.x0,-h,L.w,h);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(L.x0,GY,L.w,H-GY);ctx.clip();
  const p=pied(),dx=p?p.x-L.x0-L.w/2:0;gl(ctx,L.x0+L.w/2+dx,GY+48,150,'30,150,135',.85*L.k);gl(ctx,L.lx+dx,L.ly,44,'79,224,204',.22*L.k);ctx.restore();return true}
return{pied,shard,shardLit,lagSnap,lagWater}})();
