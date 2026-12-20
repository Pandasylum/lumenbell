/* ---------- phase I cinematics: drawing of maquette A13 (docs/decisions/da/maquette-a13-voix.html) ----------
   Entry and death of the Hollow Voice. Drawing only: the game's beats (CINE_P1, CSFX, impacts, lantern fall) are unchanged; the instants of the
   maquette are in CINE_V / VPOSE_IN / VPOSE_OUT (84-cine-phases.js). The Voice is the game's articulated body (VA, 24-p1-boss.js) driven by the
   maquette's keys (S.vPose); the mirrors of the hall are the game's SHARDS. Maquette coordinates (Voice at x 684, face at y 122) are laid on the game's
   by a translation (see `at`). */
const CV=(()=>{
const TAU=Math.PI*2,sm=k=>k*k*(3-2*k),sg=(t,a,d)=>clamp((t-a)/d,0,1),rn=s=>()=>(s=(s*16807)%2147483647)/2147483647,P2=d=>new Path2D(d);
const MX=684,MFY=122,MMY=186;   // the maquette's Voice x, face y, centre of the great mirror
const lgr=(c,x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(q=>g.addColorStop(q[0],q[1]));return g};
function gl(c,x,y,r,rgb,a){if(a<=0||r<=0)return;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(.35,`rgba(${rgb},${a*.4})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function brush(c,path,box,n,col,seed,ang,len,w){const r=rn(seed);c.save();c.clip(path);c.lineCap='round';for(let i=0;i<n;i++){const x=box[0]+r()*box[2],y=box[1]+r()*box[3],l=len*(.4+r()),a=ang+(r()-.5)*.5;c.strokeStyle=col;c.globalAlpha=.25+r()*.75;c.lineWidth=w*(.4+r());c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*5,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()}c.restore()}
/* smoothed keys: [[instant, value], ...] */
const cle=(t,l)=>{if(t<=l[0][0])return l[0][1];for(let i=1;i<l.length;i++)if(t<=l[i][0])return lerp(l[i-1][1],l[i][1],sm((t-l[i-1][0])/(l[i][0]-l[i-1][0])));return l[l.length-1][1]};
/* pose of the Voice at instant t of the entry / of the death (maquette poseVoixT); `visage` = the mirror-face is still there */
function pose(mode,t){const out=mode==='out',P={bg:0,bd:0,serre:0,tete:0,buste:0,vent:0,mains:false,visage:true,choc:0,defait:0,x:0,y:0},K=out?VPOSE_OUT:VPOSE_IN;
  for(const k in K)P[k]=cle(t,K[k]);
  if(out){P.mains=t>1.9&&t<3.15;P.visage=t<3.1;P.defait=sm(sg(t,CINE_V.undo.t,CINE_V.undo.d))}
  return P}
/* where the mirror-face is for pose P (the light of the staff strikes it, the lantern falls from it): VOICE_ART scale, as the game's body */
function facePos(P,vp){const a=P.tete+P.buste,y=-43*VOICE_ART.s;return{x:vp.x+P.x-Math.sin(a)*y,y:vp.y+VOICE_ART.oy-52*VOICE_ART.s+Math.cos(a)*y+P.y}}
/* the mirrors of the hall: lit state of mirror `si` during a cinematic of phase I (read by bg2): `on` = glow, `off` = how far it went out (0 -> 1) */
function shard(si){const c=S.cine;if(!c||S.phase!==2)return null;const t=gt-c.t0;
  if(c.k==='in'){const L=CINE_V.lit;return{on:Math.max(L.keep,sg(t,si*L.step,L.d)*(1-L.dim*sg(t,L.dimT,L.dimD))),off:0}}
  const D=CINE_V.die,o=D.order.indexOf(si),m=sg(t,D.t+(o<0?si:o)*D.step,D.d);return{on:1-m,off:m}}
/* laid inside bg2 on a mirror already translated / rotated to its centre (size s) */
function shardLit(s,st){const c=ctx,on=st.on,off=st.off;
  if(on>0){gl(c,0,0,s*1.8,'166,227,204',.28*on);c.save();c.globalAlpha*=on*(1-off);c.fillStyle='rgba(214,250,238,.55)';c.fill(P2(`M0 ${-s}L${s*.5} ${-s*.1}L0 ${s*.1}Z`));c.strokeStyle='#e4fff4';c.lineWidth=1.4;c.stroke(P2(`M${-s*.46} ${s*.18}L0 ${-s}L${s*.5} ${-s*.1}`));c.restore()}
  if(off>0&&off<1)gl(c,0,0,s*4*(1-off)+4,'235,255,250',.9*(1-off))}
/* the great mirror is born: ten fragments come from the mirrors of the hall to the place of the Voice, violet cracks run, then it bursts */
const OG=[[0,-128],[34,-96],[54,-48],[56,28],[50,104],[0,98],[-50,104],[-56,28],[-54,-48],[-34,-96]];
const TONS=['#a6e3cc','#6fbcae','#3f8f8c','#25666c','#1c5560','#2d5f6e','#3a4a70','#4a5a86','#5fa6a4','#c4efdd'];
function mirrorBirth(t,ox,oy){const c=ctx,B=CINE_V.born,r=rn(91);c.save();c.translate(ox,oy);
  OG.forEach((a,i)=>{const b=OG[(i+1)%OG.length],m=[(i%2?7:-5),(i%3?-8:12)],cx=(a[0]+b[0]+m[0])/3,cy=(a[1]+b[1]+m[1])/3;
    const come=sm(sg(t,B.t+i*B.step,B.d)),go=t-B.go,q=shardPos(i),sx=q.x-ox,sy=q.y-oy;if(come<=0||go>1.3)return;
    let x=lerp(sx,MX+cx,come),y=lerp(sy,MMY+cy,come),rot=(1-come)*(r()*4-2),k=lerp(.25,1,come),al=Math.min(1,come*3);
    if(go>0){const n=Math.atan2(cy,cx),v=190+r()*190;x+=Math.cos(n)*v*go*(1-go*.3);y+=Math.sin(n)*v*go*(1-go*.3)+190*go*go;rot=go*(r()*7-3.5);al=1-sg(go,.7,.6)}
    const p=P2(`M${a[0]-cx} ${a[1]-cy}L${b[0]-cx} ${b[1]-cy}L${m[0]-cx} ${m[1]-cy}Z`);
    c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(rot);c.scale(k,k);
    c.fillStyle=TONS[i];c.fill(p);brush(c,p,[-60,-80,120,160],30,'rgba(230,255,244,.18)',200+i,1.9,22,3);brush(c,p,[-60,-80,120,160],22,'rgba(3,14,24,.22)',300+i,1.8,24,4);
    c.strokeStyle='rgba(224,255,242,.9)';c.lineWidth=1.8;c.beginPath();c.moveTo(a[0]-cx,a[1]-cy);c.lineTo(b[0]-cx,b[1]-cy);c.stroke();
    c.strokeStyle='rgba(4,22,30,.55)';c.lineWidth=1.2;c.beginPath();c.moveTo(a[0]-cx,a[1]-cy);c.lineTo(m[0]-cx,m[1]-cy);c.stroke();c.restore()});
  const f=sg(t,CINE_V.crack.t,CINE_V.crack.d);
  if(f&&t<B.go){c.save();c.translate(MX,MMY-6);c.lineCap='round';c.lineJoin='round';[0,1,3,4,6,8].forEach(i=>{const a=OG[i],d=[[0,0],[a[0]*.38+(i%2?9:-9),a[1]*.38],[a[0]*.62+(i%2?-7:8),a[1]*.66],[a[0]*.92,a[1]*.92]];
    const trace=(col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(0,0);let reste=f*3;for(let j=1;j<4&&reste>0;j++,reste--){const u=Math.min(1,reste);c.lineTo(lerp(d[j-1][0],d[j][0],u),lerp(d[j-1][1],d[j][1],u))}c.stroke()};
    c.shadowColor='#c79bff';c.shadowBlur=9;trace('#a46bff',3.2);c.shadowBlur=0;trace('#f6efff',1)});c.restore()}
  c.restore()}
/* glow of the great mirror, then the rings of the first wail (entry) */
function birthFx(t,ox,oy){const c=ctx,L=CINE_V.lum,R=CINE_V.rings;
  const lum=sm(sg(t,L.t,L.d))*(1-sg(t,CINE_V.born.go,L.off));if(lum>0)gl(c,MX+ox,180+oy,190,'166,227,204',.34*lum);
  if(t>R.t&&t<R.t+R.d){const q=sg(t,R.t,R.d);for(let i=0;i<3;i++){const k=q*1.5-i*.22;if(k>0&&k<1){c.strokeStyle=`rgba(200,170,255,${.55*(1-k)})`;c.lineWidth=3*(1-k)+1;c.beginPath();c.arc(MX+ox,MFY+oy,30+k*230,0,TAU);c.stroke()}}}}
/* fragments that fall (death, burst; the maquette's eclats_) */
function sparks(x,y,t,n,seed,vit,col){const r=rn(seed);ctx.save();ctx.globalCompositeOperation='screen';for(let i=0;i<n;i++){const a=r()*TAU,v=vit*(.3+r()),life=.5+r()*.9;if(t<0||t>life)continue;const d=v*t*(1-t/(life*2.4));ctx.fillStyle=`rgba(${col},${1-t/life})`;ctx.beginPath();ctx.arc(x+Math.cos(a)*d,y+Math.sin(a)*d+90*t*t,1+r()*2,0,TAU);ctx.fill()}ctx.restore()}
/* ---- the water shows the keeper late (entry): a clean copy of the hall behind the Voice + the keeper and her / his lantern, reflected in place of the Voice ---- */
const BAND=288,SRC=220,LAG_A=.95;   // LAG_A: opacity of the late reflection (the maquette's water: .62 -> .95)
let snap=null,keep=null;
function lagK(t){const L=CINE_V.lag;return sm(sg(t,L.on,L.onD))*(1-sm(sg(t,L.off,L.offD)))}
/* called at the start of cineBoss, before the Voice and the Watcher are drawn: the hall alone, then the keeper laid on it */
function lagSnap(t,vp){const k=lagK(t);S.lagRef=null;if(k<=0)return;
  const cv=ctx.canvas,sc=cv.width/W,x0=Math.round(vp.x-BAND/2);
  const nw=Math.ceil(BAND*sc);if(!snap||snap.width!==nw){snap=LB.cacheLayer(BAND,SRC,()=>{},{k:sc});keep=LB.cacheLayer(BAND,SRC,()=>{},{k:sc})}   // (LB.cacheLayer: the page's one canvas factory)
  const w=snap.width,h=snap.height;
  const s=snap.getContext('2d');s.setTransform(1,0,0,1,0,0);s.clearRect(0,0,w,h);
  try{s.drawImage(cv,Math.round((x0+(LB.ailes.E||0))*sc),Math.round((GY-SRC)*sc),w,h,0,0,w,h)}catch(e){return}
  /* the keeper: the Watcher turned towards the Voice's place, tinted turquoise, lantern a pale flame */
  const q=keep.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,w,h);q.setTransform(sc,0,0,sc,-x0*sc,-(GY-SRC)*sc);
  const xh=vp.x+23;q.save();q.translate(2*xh,0);q.scale(-1,1);LB.drawWatcher(q,xh,GY,'idle',rt,{lamp:1,breath:true});q.restore();
  q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(150,240,215,.65)';q.fillRect(0,0,w,h);q.restore();
  const lx=xh-64.7,ly=GY-166;gl(q,lx,ly,120,'79,224,204',.9);q.fillStyle='#d8fff6';q.beginPath();q.ellipse(lx,ly,11,15,0,0,TAU);q.fill();
  s.drawImage(keep,0,0);
  S.lagRef={img:snap,x0,w:BAND,h:SRC,k,lx,t}}
/* inside mirrorFloor (already clipped to the water, transform = the reflection): draws the lagging band over the live reflection */
function lagWater(a){const L=S.lagRef;if(!L)return false;const c=ctx.canvas,sc=c.width/W,h=SRC,E=LB.ailes.E||0;   /* E : ailes (LB.ailes) */
  ctx.save();ctx.beginPath();ctx.rect(-E,GY,W+2*E,H-GY);ctx.rect(L.x0,GY,L.w,H-GY);ctx.clip('evenodd');
  ctx.globalAlpha=a;ctx.translate(0,GY);ctx.scale(1,-.5);try{ctx.drawImage(c,0,Math.round((GY-h)*sc),LB.ailes.rw(c),Math.round(h*sc),-E,-h,W+2*E,h)}catch(e){}ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(L.x0,GY,L.w,H-GY);ctx.clip();
  ctx.translate(0,GY);ctx.scale(1,-.5);ctx.globalAlpha=a*(1-L.k);try{ctx.drawImage(c,Math.round(L.x0*sc),Math.round((GY-h)*sc),Math.round(L.w*sc),Math.round(h*sc),L.x0,-h,L.w,h)}catch(e){}
  ctx.globalAlpha=LAG_A*L.k;ctx.drawImage(L.img,0,0,L.img.width,L.img.height,L.x0,-h,L.w,h);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(L.x0,GY,L.w,H-GY);ctx.clip();
  gl(ctx,L.x0+L.w/2,GY+48,150,'30,150,135',.85*L.k);gl(ctx,L.lx,GY+166/1.85,70,'79,224,204',1*L.k);ctx.restore();return true}
/* rings on the water where the keeper's reflection leaves (entry) */
function ripple(t,vp){const L=CINE_V.lag;if(t<L.ripple||t>L.ripple+L.rippleD)return;const q=sg(t,L.ripple,L.rippleD);
  ctx.strokeStyle=`rgba(200,250,240,${.8*(1-q)})`;ctx.lineWidth=2;for(let i=0;i<3;i++){const R=q*150+i*22;ctx.beginPath();ctx.ellipse(vp.x,GY+44,R,R*.16,0,0,TAU);ctx.stroke()}}
/* mix of two poses (numbers blended, flags of the target) */
function mix(a,b,k){const o=Object.assign({},b);for(const n of['bg','bd','serre','tete','buste','vent','choc','x','y'])o[n]=lerp(a[n]||0,b[n]||0,k);o.mains=k<.5?!!a.mains:b.mains;return o}
/* ---- lot 8 : rien de caché sous un éclair ni dans un fondu ---- */
/* temps de la maquette pour un temps réel de l'entrée : l'approche dans la glace s'insère entre t0 et l'éclatement, la suite est décalée de hold */
function tm(t){const V=CINE_V.entree;if(t<V.t0)return t;const d=.2+V.hold;return t<V.t0+d?V.t0+(t-V.t0)*.2/d:t-V.hold}
function glace(cx,cy,k){ctx.beginPath();OG.forEach((p,i)=>i?ctx.lineTo(cx+p[0]*k,cy+p[1]*k):ctx.moveTo(cx+p[0]*k,cy+p[1]*k));ctx.closePath()}
/* entrée : le grand miroir se forme (maquette), la Voix y grandit, découpée par la glace et teintée par elle, puis elle la crève et sort jusqu'à sa place, opaque */
function entree(t,vp,ox,oy){
  const V=CINE_V.entree,B=CINE_V.birth,m=tm(t),cx=MX+ox,cy=MMY+oy;
  lagSnap(m,vp);   // before anything else is drawn: the water will show this copy of the hall (+ the keeper) in place of the Voice
  fadeAll(.8*(1-clamp((m-2.4)/1.2,0,1)));
  if(m<CINE_V.born.go+CINE_V.born.goD)mirrorBirth(m,ox,oy);
  birthFx(m,ox,oy);
  if(t<V.t0)return;
  const ap=sm(sg(t,V.t0,.2+V.hold)),cr=sg(m,B.t,V.cross),P=pose('in',m),fp=facePos(P,vp),k2=cr>0?eout(cr):0;
  const sc=cr>0?lerp(V.pres,1,k2):lerp(V.loin,V.pres,ap),ax=lerp(cx,fp.x,k2),ay=lerp(cy-22,fp.y,k2);   // in the glass her face is at the mirror's centre
  if(cr>0&&once('b')){burst(cx,cy,60,'#e2d2ff',8,1.3,.12);S.shake=8}
  ctx.save();
  if(cr<1){glace(cx,cy,1+cr*cr*7);ctx.clip()}   // the glass cuts her out; the passage opens from the centre
  S.vPose=P;ctx.save();ctx.translate(ax,ay);ctx.scale(sc,sc);ctx.translate(-fp.x,-fp.y);drawVoice(0,1,m<3.6&&cr>.5?1:0,0);ctx.restore();S.vPose=null;
  const tn=V.teinte*(1-ap*.45)*(1-clamp(cr*2.2,0,1));
  if(tn>0){ctx.fillStyle=`rgba(37,102,108,${tn})`;ctx.fillRect(cx-70,cy-140,140,260);
    ctx.fillStyle=`rgba(214,250,238,${tn*.5})`;ctx.fill(P2(`M${cx-40} ${cy+70}L${cx-20} ${cy+70}L${cx+34} ${cy-96}L${cx+22} ${cy-104}Z`));ctx.fill(P2(`M${cx+6} ${cy+92}L${cx+14} ${cy+92}L${cx+50} ${cy-30}L${cx+46} ${cy-40}Z`))}
  ctx.restore()}
/* chute : le visage-miroir a éclaté, la robe est vide ; elle s'aplatit sur l'eau comme une étoffe (les pièces se défont : pose de la maquette), trois rides, puis elle s'enfonce */
function chute(t,vp,PU){
  const V=CINE_V.chute;if(t>=V.fin)return;
  const f=sg(t,V.t0,V.d),e=f*f,s=eio(sg(t,V.coule[0],V.coule[1]));
  ctx.save();ctx.beginPath();ctx.rect(-40,-200,W+80,GY+200);ctx.clip();
  ctx.translate(vp.x,GY+s*V.coule[2]);ctx.scale(1+V.large*e,1-(1-V.plat)*e);ctx.rotate(-.05*Math.sin(f*Math.PI));ctx.translate(-vp.x,-GY);
  S.vPose=PU;drawVoice(0,1,0,0);S.vPose=null;ctx.restore();
  const q=(t-(V.t0+V.d*.86))/1.5;
  if(q>0&&q<1){ctx.lineWidth=2;ctx.strokeStyle=`rgba(200,250,240,${.6*(1-q)})`;for(let i=0;i<3;i++){const r=60+q*150+i*24;ctx.beginPath();ctx.ellipse(vp.x,GY+3,r,r*.1,0,0,TAU);ctx.stroke()}}}
return{mix,pose,facePos,shard,shardLit,mirrorBirth,birthFx,sparks,lagSnap,lagWater,ripple,sg,sm,tm,entree,chute}})();
