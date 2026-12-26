/* harpoon of the Rust Elder, readability pass of 6 Nov 2026 (docs/decisions/2026-11-06-ch2-lisibilite-voix-ancien-phare.md). PROVISIONAL, to tune by eye:
   stick  delay before the recall = old 1 s x .75; gap  between the two plank shocks = old .35 + .15 s (seconds, no multiplier);
   nail   two rusty nails sticking out of the plank (n = 1 upper, 2 lower): r = thickness and len = length (px), off = place along the plank (share of its length), dir = direction (towards the Watcher), rafter / rdir = the same on the ceiling plank, glow = halo (px), lead = it lights up this many s before its shock */
const HARPOON_FX={stick:.5,gap:.5,nail:{r:4,len:26,off:.3,dir:{x:-.97,y:-.24},rafter:[.5,.8],glow:34,lead:.35}};
/* ---------- boss 1: the Rust King ---------- */
const LIS2={on:true,fr:[],
  set(){for(const f of LIS2.fr)try{f()}catch(e){}}};
/* piecewise keys with an eased step (the maquette's `key`): [[t,v],...] */
function keyK(t,K){if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,v]=K[i-1],[b,w]=K[i];return lerp(v,w,eio((t-a)/(b-a)))}return K[K.length-1][1]}
function drawBoss1(){
  const A=anim1();const X=700+A.lunge;
  if(!S.cine){S.walkLegs=A.stomp?[{dx:0,dy:0},{dx:-6,dy:A.stomp}]:null;S.bodyBob=A.stomp?-A.stomp*.12:0}
  ctx.save();
  const sh=A.toll*(Math.random()-.5)*8,br=Math.sin(rt*1.1)*2.5;   // br only places the impact points (S.kingHead...): the drawing does not breathe
  ctx.translate(X+sh,0);
  const ty=GY-224+br;                 // top of the upper torso bell
  const rS={x:80,y:ty+22};  // shoulders (game geometry: the impact points hang on it)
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
  ANCIEN.draw({X,hot:!S.rip&&!AG.joue()&&gt-S.bossFlash<.15?.85*(1-(gt-S.bossFlash)/.15):0,A,G:ANCIEN.gestes(A),lean:.055*rk+(LM?LM.lean:0),rt,idle,lit,meca:!S.cine&&S.mode!=='ko',flare:Math.max(LM?Math.max(rf,LM.coeur):rf,dz?DYN.ancien().coeur:0),bb:(S.bodyBob||0)-6*rk+(LM?LM.br:0)+(dz?DYN.ancien().bb:0),legs:S.walkLegs,hr:A.toll*Math.sin(gt*60)*.09+.28*rk+(LM?LM.tr:0)+(dz?DYN.ancien().hr:0),fistH:LM?LM.h:null,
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
const XB=28;   // impact on the hull, shift of the hull side
function dot(c,x,y,r,col){if(r<=0)return;c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
const voile=(c,a)=>{if(a>0){c.fillStyle=`rgba(1,6,14,${a})`;c.fillRect(-40,-40,W+80,H+80)}};
const flash=(c,rgb,a)=>{if(a>0){c.fillStyle=`rgba(${rgb},${Math.min(a,.7)*LB.access.voile()})`;c.fillRect(-40,-40,W+80,H+80)}};
function pluie(c,t,a){if(a<=0)return;c.strokeStyle=`rgba(180,240,230,${.42*a})`;c.lineWidth=1.4;c.beginPath();for(let i=0;i<240;i++){const u=(t*(1.5+R_(i,1))+R_(i,2))%1,x=R_(i,3)*1400-u*320,y=u*600-40;c.moveTo(x,y);c.lineTo(x-14,y+26)}c.stroke()}
/* the sea blade : la vague commune (LB.matiere.vague), au ton de la mer, des larmes (violet) ou du Veilleur (amber) */
const TON={sea:'mer',violet:'larmes',amber:'or'},lame=(c,x,h,al,t)=>LB.matiere.vague(c,x,G_,h,al,t,'mer');
/* the plank carried by a wave then thrown out of it: wave from `part` to `hit` (the wave's own times), shown from `pS`, thrown at `hit`, lands 1 s later; py = its height on the wave, ox = its place on the wave */
const PL={recul:120,bas:62,dos:.75,pris:0};   // la planche dans la vague : recul et profondeur au départ, pente du dos, ligne d'eau sur elle
function plank(c,u,part,hit,pS,py,ox,IMP,W0){const pa=sm_(u,pS,.25);if(pa<=0||u>=hit+1)return;let x,y,an;
  if(u<hit){/* portée par l'eau : elle remonte le dos de la vague avec les filets, roule, à moitié prise dedans ; elle n'en sort qu'à la crête, au moment d'être jetée */const k=clamp((u-part)/(hit-part)),front=lerp(870+XB,W0,k),r=1-sm_(u,hit-.45,.45),q=1-k;x=Math.min(930+XB,front+ox+PL.recul*q*q);y=py+PL.bas*q*q+Math.sin(u*7)*9*r;an=-.35+(PL.dos*q+Math.sin(u*5)*.13)*r;
    const L=190,e=PL.pris*(.25+.75*r),n=14,F=v=>e-Math.sin(v*9+u*11)*2.6-Math.sin(v*4-u*6)*3.4,B=[];for(let i=0;i<=n;i++){const v=i/n;B.push([(v-.5)*(L+26),F(v)])}
    c.save();c.translate(x,y);c.rotate(an);/* la part sous l'eau : on la devine */c.save();c.beginPath();c.rect(-L,-60,2*L,120);c.clip();plancheCale(0,0,0,L,pa*.26);c.restore();
    c.save();c.beginPath();c.moveTo(-L,-60);c.lineTo(L,-60);c.lineTo(L,B[n][1]);for(let i=n;i>=0;i--)c.lineTo(B[i][0],B[i][1]);c.lineTo(-L,B[0][1]);c.closePath();c.clip();plancheCale(0,0,0,L,pa);c.restore();
    /* l'eau qui la recouvre : un ourlet, puis l'écume qu'elle fend */c.globalAlpha*=pa*Math.min(1,.35+r);for(const[d,w,col]of[[3,5,'rgba(20,92,98,.85)'],[.5,2.6,'#9fe0cf'],[-.6,1.2,'#effff8']])LB.matiere.plein(c,B.map(p=>[p[0],p[1]+d]),w,col,v=>Math.sin(Math.PI*v)*(.55+.45*Math.sin(v*17+u*13)));
    for(let i=0;i<9;i++){const q=(u*1.7+R_(i,6))%1;dot(c,-L*.5+R_(i,7)*L*.9+q*34,e-6*Math.sin(Math.PI*q)-3,(2+2.4*R_(i,8))*(1-q),'#effff8')}c.restore();return}
  else{const k=clamp((u-hit)/1.0),x0=W0+ox;x=lerp(x0,IMP.x+30,k);y=lerp(py,IMP.y,k*k)-Math.sin(Math.PI*k)*95;an=-.35+k*TAU*1.5;
    for(let j=1;j<5;j++){const v=Math.max(0,k-j*.045);plancheCale(lerp(x0,IMP.x+30,v),lerp(py,IMP.y,v*v)-Math.sin(Math.PI*v)*95,-.35+v*TAU*1.5,190,pa*(.22-j*.04))}}
  plancheCale(x,y,an,190,pa);c.save();c.globalAlpha=pa;for(let i=0;i<10;i++){const q=(u*2+R_(i,6))%1;dot(c,x+40+q*70,y+(R_(i,7)-.5)*40+q*q*50,3*(1-q),`rgba(224,255,246,${1-q})`)}c.restore();}
/* one-shot effects (screen shake of the maquette's `sh`, and the sounds) */
function events(L,t){const E=L.ev||(L.ev={}),d=L.dt,pl=L.th.find(x=>x.pousse),tard=pl?pl.pousse/L.f:0;   // tard: the plank falls once the great blade has passed

  const A=[[2.0,18,'slam'],[2.1,0,'crackRun'],[2.3,0,'rumble'],[3.2,12,'step']].map(x=>[x[0],x[1],x[2]]);
  if(L.p1)A.push([3.2,0,'whoosh'],[4.2,0,'chunk']);
  A.push([5.2+d,26,'slam'],[5.3+d,0,'crackRun'],[5.5+d,0,'rumble'],[6.8+d,18,'whoosh'],[7.8+d+tard,16,'chunk']);
  A.forEach(([a,f,fx],i)=>{if(t>=a&&!E[i]){E[i]=1;if(f)S.shake=Math.max(S.shake,f/1.67);MUSIC.fx(fx)}})}
const on=(c,gy,x,h,a,t,pal)=>LB.matiere.vague(c,x,gy,h,a,t,TON[pal||'sea']);
return{draw(){const L=lameLive();if(!L)return;const t=(gt-lameT0(L))/L.f;events(L,t);ctx.save();ctx.translate(0,6);ANFX.scene(ctx,L,t,{voile,plank,flash,pluie,XB,sm_,G_});ctx.restore()},
  wave(x,h,a){ctx.save();ctx.translate(0,GY-G_);ANFX.vague(ctx,x,h,a*ctx.globalAlpha,gt,false);ctx.restore()},on}})();
const lameDraw=LAMEFX.draw,lameWave=LAMEFX.wave,lameOn=LAMEFX.on;
