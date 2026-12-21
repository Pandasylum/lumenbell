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
/* piecewise keys with an eased step (the maquette's `key`): [[t,v],...] */
function keyK(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,v]=K[i-1],[b,w]=K[i];return lerp(v,w,eio((t-a)/(b-a)))}return K[K.length-1][1]}
function drawBoss1(){
  const A=anim1();const X=700+A.lunge;
  if(!S.cine){S.walkLegs=A.stomp?[{dx:0,dy:0},{dx:-6,dy:A.stomp}]:null;S.bodyBob=A.stomp?-A.stomp*.12:0}
  ctx.save();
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
  // the whole body, one drawing (ANCIEN, 35-ancien-corps.js)
  const lit=clamp(.6+.3*Math.sin(rt*2.4)+A.toll*.6,0,1);
  const idle=A.onBack&&!A.larm&&!A.toll&&!A.lunge&&!A.stomp&&!A.chain&&!A.harp&&!A.coil&&!S.noAnchor&&!S.cine&&S.mode!=='ko'&&!A.lame&&Math.abs(A.armA-ARM_REST)<.08;
  // the riposte lands on him (maquette boss2, `riposte`): he rocks back (lean), the head rings hollow (hr), the bust jolts (bb), the heart flares; keys in seconds after the hit
  const hT=S.kingHitT==null?-1:gt-S.kingHitT,rk=hT>=0?keyK(hT,[[0,0],[.1,1],[.5,.55],[1.2,0]]):0,rf=hT>=0?keyK(hT,[[-.1,0],[0,1],[.8,0]]):0;
  S.kingHeart={x:X+sh-12,y:GY-192};S.kingTop={x:X+sh-36,y:GY-252};   // where the Watcher's light strikes: the heart (cage) and the head bell
  const LM=A.lame;ctx.save();
  const hale=!!S.pat&&S.threats.some(t=>t.k==='hpOut'&&gt>=t.ti+DYN_T.creux.hale&&gt<=t.ret),dz=idle||hale;if(dz&&S.pat&&S.mode==='play')S.dynCreux=gt;
  ANCIEN.draw({X,hot:gt-S.bossFlash<.15?.85*(1-(gt-S.bossFlash)/.15):0,A,G:ANCIEN.gestes(A),lean:.055*rk+(LM?LM.lean:0),rt,idle,lit,meca:!S.cine&&S.mode!=='ko',flare:Math.max(LM?Math.max(rf,LM.coeur):rf,dz?DYN.ancien().coeur:0),bb:(S.bodyBob||0)-6*rk+(LM?LM.br:0)+(dz?DYN.ancien().bb:0),legs:S.walkLegs,hr:A.toll*Math.sin(gt*60)*.09+.28*rk+(LM?LM.tr:0)+(dz?DYN.ancien().hr:0),fistH:LM?LM.h:null,
    onBack:A.onBack,noAnchor:!!S.noAnchor,omit:S.omit,bras:S.cineBras,armA:A.armA,clap:A.clap,rh:{x:rh.x,y:rh.y-GY-br},
    larm:A.larm||0,dth,chainOn:!!A.chain,thrown:thrown?{tip:{x:tip.x,y:tip.y-GY},a:ha}:null});
  if(ANCIEN.CROWN.ok)S.clapTip={x:ANCIEN.CROWN.x+X+sh,y:GY+ANCIEN.CROWN.y};   // where the anchor really strikes (trail, warm rim)
  ctx.restore();
  if(A.chain&&A.chain.k>.9)glow(tip.x,tip.y,30,A.chain.ok?'rgba(127,214,255,.9)':'rgba(230,200,150,.9)',.8);
  // the head bell: where the counter hits it
  S.kingHead={x:X+sh-6,y:ty+20};
  if(A.toll>0)ANFX.tollTete(A.toll);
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
const G_=424,TAU=Math.PI*2,sm_=(t,a,d)=>clamp((t-a)/d,0,1);
const R_=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const X_=[940,214],XB=28;   // impact on the hull, shift of the hull side
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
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
/* one-shot effects (screen shake of the maquette's `sh`, and the sounds) */
function events(L,t){const E=L.ev||(L.ev={}),d=L.dt,u=t-d;
  const A=[[2.0,18,'slam'],[2.1,0,'crackRun'],[2.3,0,'rumble'],[3.2,12,'step']].map(x=>[x[0],x[1],x[2]]);
  if(L.p1)A.push([3.2,0,'whoosh'],[4.2,0,'chunk']);
  A.push([5.2+d,26,'slam'],[5.3+d,0,'crackRun'],[5.5+d,0,'rumble'],[6.8+d,18,'whoosh'],[7.8+d,16,'chunk']);
  A.forEach(([a,f,fx],i)=>{if(t>=a&&!E[i]){E[i]=1;if(f)S.shake=Math.max(S.shake,f/1.67);MUSIC.fx(fx)}})}
const on=(c,gy,x,h,a,t,pal)=>{c.save();c.translate(0,gy-G_);lame(c,x,h,a,t,PAL[pal||'sea']);c.restore()};
return{draw(){const L=lameLive();if(!L)return;const t=(gt-lameT0(L))/L.f;events(L,t);ctx.save();ctx.translate(0,6);ANFX.scene(ctx,L,t,{voile,plank,flash,pluie,X_,XB,sm_,G_});ctx.restore()},
  wave(x,h,a){ctx.save();ctx.translate(0,GY-G_);ANFX.vague(ctx,x,h,a*ctx.globalAlpha,gt,false);ctx.restore()},on}})();
const lameDraw=LAMEFX.draw,lameWave=LAMEFX.wave,lameOn=LAMEFX.on;
