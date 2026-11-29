/* ---------- counters ---------- */
/* phase I riposte: window of the laser / wave (share of the riposte), and the part of it the head needs to reach the Voice */
const CNT2={from:.22,to:.7,reach:3};
/* the ricochet of the rain riposte: orb -> a mirror of the hall (chosen once) -> the Voice */
function rainPath(){
  const c=S.cnt,vp=voicePos(0);if(c.mi==null)c.mi=mirrorPick(1,HX+150,640)[0];
  const A={x:S.orbX,y:S.orbY},M=shardPos(c.mi),V={x:vp.x,y:vp.y-84},l1=Math.hypot(M.x-A.x,M.y-A.y),l2=Math.hypot(V.x-M.x,V.y-M.y);
  return{A,M,V,l1,L:l1+l2}}
/* gold of the riposte, drawn with stacked strokes and cached glow sprites (no gradient per frame): halo, body, white core */
function goldLine(pts,w,al){ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i].x,pts[i].y);
  ctx.strokeStyle=`rgba(255,200,90,${.28*al})`;ctx.lineWidth=w*3.2;ctx.stroke();ctx.strokeStyle=`rgba(255,226,140,${.9*al})`;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle=`rgba(255,255,244,${al})`;ctx.lineWidth=w*.38;ctx.stroke()}
/* the hit on the Voice's face, once the light has arrived (same instant as before): sparks once, an expanding ring, a flash */
function counterImpact(V,e){const g=clamp((e*CNT2.reach-1)/2,0,1);if(e*CNT2.reach<1)return;
  if(!S.cnt.fx1){S.cnt.fx1=1;burst(V.x,V.y,16,'#fff3c4',6,.5)}
  glowC(V.x,V.y,70*(1-g*.4),'255,226,150',.8*(1-g));ctx.strokeStyle=`rgba(255,230,160,${1-g})`;ctx.lineWidth=5*(1-g)+1;ctx.beginPath();ctx.ellipse(V.x,V.y,18+80*eout(g),18+80*eout(g),0,0,Math.PI*2);ctx.stroke()}
/* default riposte (volley and the rage counters): a gold beam from the lantern straight at the Voice */
function counterBeam(k){
  if(!(k>CNT2.from&&k<CNT2.to))return;
  const e=(k-CNT2.from)/(CNT2.to-CNT2.from),p=voicePos(0),V={x:p.x,y:p.y-84},u=Math.min(1,e*CNT2.reach),al=1-e*.8,x1=lerp(S.orbX,V.x,u),y1=lerp(S.orbY,V.y,u);
  goldLine([{x:S.orbX,y:S.orbY},{x:x1,y:y1}],8*(1-e)+2,al);glowC(S.orbX,S.orbY,40,'255,230,160',.7*(1-e));glowC(x1,y1,46,'255,220,130',.9*al);counterImpact(V,e)}
function counterRain(k){
  if(!(k>CNT2.from&&k<CNT2.to))return;
  const e=(k-CNT2.from)/(CNT2.to-CNT2.from),P=rainPath(),u=Math.min(1,e*CNT2.reach)*P.L,al=1-e*.8,w=3.5*(1-e)+1.5+2,pts=[P.A];
  if(u<=P.l1){const q=u/P.l1;pts.push({x:lerp(P.A.x,P.M.x,q),y:lerp(P.A.y,P.M.y,q)})}
  else{const q=(u-P.l1)/(P.L-P.l1);pts.push(P.M,{x:lerp(P.M.x,P.V.x,q),y:lerp(P.M.y,P.V.y,q)})}
  goldLine(pts,w,al);glowC(P.A.x,P.A.y,36,'255,230,160',.6*(1-e));const h=pts[pts.length-1];glowC(h.x,h.y,40,'255,220,130',.85*al);
  if(u>=P.l1){const f=Math.max(0,.9-(e-P.l1/P.L/CNT2.reach)*2.5);glowC(P.M.x,P.M.y,50,'255,244,190',f);   // the mirror lights up, throws gold splinters
    for(let i=0;i<7;i++){const a=i*.9+.4,r0=14+10*(1-f),r1=r0+26*f;ctx.strokeStyle=`rgba(255,244,200,${f})`;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(P.M.x+Math.cos(a)*r0,P.M.y+Math.sin(a)*r0);ctx.lineTo(P.M.x+Math.cos(a)*r1,P.M.y+Math.sin(a)*r1);ctx.stroke()}}
  if(u>=P.L)counterImpact(P.V,e)}
function counterWail(k){
  if(!(k>CNT2.from&&k<CNT2.to))return;
  const e=(k-CNT2.from)/(CNT2.to-CNT2.from),vp=voicePos(0),bx=S.orbX+24,by=S.orbY-30,u=Math.min(1,e*CNT2.reach),env=1-e;
  // the little bell of the staff swings and rings: gold body, ring of sound
  glowC(bx,by,34,'255,226,150',.5*env);
  ctx.save();ctx.translate(bx,by);ctx.rotate(Math.sin(gt*55)*.45*env);ctx.fillStyle=`rgba(255,236,170,${.35+.65*env})`;
  ctx.beginPath();ctx.moveTo(-9,6);ctx.quadraticCurveTo(-9,-8,0,-10);ctx.quadraticCurveTo(9,-8,9,6);ctx.closePath();ctx.fill();ctx.fillRect(-1.5,6,3,3);ctx.restore();
  for(let i=0;i<2;i++){const q=(e*2.2+i*.5)%1;ctx.strokeStyle=`rgba(255,236,170,${.5*(1-q)*env})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,by,10+26*q,0,Math.PI*2);ctx.stroke()}
  // the soft wave travelling to the Voice (gold crescents, light and slow, with a few motes), then a calm glow on her
  const x=lerp(bx,vp.x-70,eout(u)),y=lerp(by,vp.y-60,u);
  for(let i=0;i<4;i++){ctx.strokeStyle=`rgba(255,${230-i*8},${170-i*20},${(.7-i*.15)*(1-e*.7)})`;ctx.lineWidth=5-i;ctx.beginPath();ctx.ellipse(x-i*14,y,16+i*3+e*20,60+e*40,0,-Math.PI*.45,Math.PI*.45);ctx.stroke()}
  for(let i=0;i<6;i++){const m=(e*1.6+i/6)%1;glowC(x-m*60+Math.sin(i*2.3)*8,y+Math.sin(i*5.1)*(30+e*30),9,'255,236,170',.7*(1-m)*(1-e))}
  if(u>=1)glowC(vp.x,vp.y-90,80,'150,255,235',.5*Math.sin(Math.PI*clamp((e-1/CNT2.reach)/(1-1/CNT2.reach),0,1)))}
/* one-shot sounds of the riposte variants, at the moment the laser / wave leaves, and at the ricochet */
function counterVariantFx(){
  const c=S.cnt;if(c&&c.k===1)return kingCounterFx(c);
  if(!c||c.k!==2)return;const k=(gt-c.t)/c.dur;
  if(k>=CNT2.from&&!c.s1){c.s1=1;if(c.spell==='wail')MUSIC.fx('bellChime')}
  if(c.spell==='rain'&&!c.s2){const P=rainPath(),e=(k-CNT2.from)/(CNT2.to-CNT2.from);if(e>=P.l1/P.L/CNT2.reach){c.s2=1;MUSIC.fx('glints')}}}
function drawCounter(){
  if(!S.cnt)return;const k=(gt-S.cnt.t)/S.cnt.dur;ctx.save();ctx.globalCompositeOperation='lighter';
  if(S.cnt.k===1)counterKing(k);   // one counter per spell of the Elder (64-prologue.js)
  else if(S.cnt.k===2){
    /* phase I riposte, one variant per spell (same window and same hit moment, only the drawing and the sound change):
       volley = a laser straight at the Voice; rain = a small laser that ricochets on a mirror of the hall, then hits the Voice;
       wail = the bell of the staff rings and sends a light wave that unsettles the Voice and calms the despair */
    const sp=S.cnt.spell;
    if(sp==='rain')counterRain(k);else if(sp==='wail')counterWail(k);
    else counterBeam(k)}
  else if(S.cnt.k===3)counter3(k);   // 40-boss-drowned-beacon.js
  ctx.restore();
}

/* ---------- visual help ---------- */
/* the cue of the series for a real attack (LB.cue, decision 8 of 28 October, as in Chapter I): a bar above the head in Normal and
   Hard, a ring closing round the Watcher in Easy. This chapter keeps its own cues: the half-circle of the beams (hold: dashed to get
   ready, full to hold) and the dashed ring of a reflection (fake). CUE_Y: height of the bar above the feet, per internal phase (in
   phase III the stamina bar sits at 206, the bar goes above it). */
const CUE_Y={1:206,2:206,3:218};
function drawHelp(){
  if(!LB.help.on()||S.mode!=='play')return;
  const easy=S.dk==='easy';let next=null;
  for(const th of S.threats){
    if(th.done)continue;
    if(th.hold){if(gt>=th.t0&&gt<=th.tb){const on=gt>=th.ta;ctx.save();ctx.strokeStyle=on?'#e8fdff':'rgba(232,253,255,.6)';ctx.lineWidth=on?4:2;if(!on)ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(HX,GY-40,on?100:100+40*clamp((th.ta-gt)/1.2,0,1),Math.PI,0);ctx.stroke();ctx.restore()}continue}
    if(gt<th.t0)continue;
    if(th.real){if(th.ti>gt&&(!next||th.ti<next.ti))next=th;continue}   // the series' cue shows the next real attack only, as in Chapter I
    const span=Math.min(1,th.ti-th.t0),k=(th.ti-gt)/span;if(k>1||k<-.3)continue;
    const r=26+64*Math.max(0,k);
    ctx.save();ctx.strokeStyle='rgba(170,160,190,.7)';ctx.lineWidth=2;ctx.setLineDash([5,6]);
    ctx.beginPath();ctx.arc(HX+10,HY-10,r,0,Math.PI*2);ctx.stroke();ctx.restore();
  }
  if(next){ctx.save();LB.cue(ctx,{x:HX,y:GY-CUE_Y[S.phase],cx:HX+10,cy:HY-10,r:70,tt:next.ti-gt,act:PT().act,easy});ctx.restore()}
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(HX+10,HY-10,26,0,Math.PI*2);ctx.stroke();
}

/* ---------- frame ---------- */
let last=performance.now();
function draw(){
  ctx.setTransform(SC,0,0,SC,0,0);
  if(S.mode==='epilogue'||S.mode==='prologue'){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);return}   // drawn by LB.cine in its own frame (72-flow.js)
  if(S.mode==='card'&&S.still){ctx.save();drawStill(S.still);ctx.restore();const vs=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vs.addColorStop(0,'rgba(0,0,0,0)');vs.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vs;ctx.fillRect(0,0,W,H);return}
  ctx.save();
  if(S.shake>.3)ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);
  const ph=S.phase;
  S.camDY=0;if(S.cine&&ph===1&&S.cine.k==='in'){const C=CINE_P2;S.camDY=C.descD*(1-eio(clamp((gt-S.cine.t0)/C.desc,0,1)));if(S.camDY>0)ctx.translate(0,S.camDY)}
  if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3,z=1+(C.revealZ-1)*(1-eio(clamp((gt-S.cine.t0)/C.reveal,0,1)));if(z>1){ctx.translate(C.revealX,C.revealY);ctx.scale(z,z);ctx.translate(-C.revealX,-C.revealY)}}
  if(S.cine&&ph===3&&S.cine.k==='out'){const C=CINE_P3,z=1+(C.zoomZ-1)*eio(clamp((gt-S.cine.t0-C.zoom)/C.zoomD,0,1));if(z>1){const cx=BELL_REST.x-20,cy=GY-40;ctx.translate(cx,cy);ctx.scale(z,z);ctx.translate(-cx,-cy)}}
  [bg1,bg2,bg3][ph-1]();
  if(S.cine)cineBoss();
  else{const rc=(S.mode==='play'||S.mode==='ko')?S.recoil*SHOCK.recoilPx:0,hk=gt-(S.bossHurtT==null?-9:S.bossHurtT),hu=hk>=0&&hk<SHOCK.hurt?Math.sin(Math.PI*hk/SHOCK.hurt):0;
    const body=f=>{if(!rc&&!hu){f();return}const c=bossCore();ctx.save();ctx.translate(c.x+rc,GY);ctx.rotate(hu*.035);ctx.translate(-c.x,-GY);f();ctx.restore()};
    if(ph===1){body(drawBoss1);drawRust()}
    else if(ph===2){body(drawBoss2)}
    else if(S.form===2)body(drawEclGame);else{beaconHide();body(drawBoss3);drawBeacon();drawBeaconFx()}}
  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);drawHero();ctx.restore()}
  else{ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');ctx.save();ctx.translate(HX,GY);ctx.rotate(-Math.PI/2*.9);ctx.translate(-HX,-GY);heroShape(HX,GY,'down',{},.3);ctx.restore()}
  if(S.post){const f=S.post;S.post=null;f()}
  if(ph===2)hatchRing();
  if(ph===2){mirrorFloor();if(S.cine&&S.cine.k==='out')sinkGlow(gt-S.cine.t0)}
  if(ph===2)drawOrbs();
  if(ph===1&&!S.cine){drawRustHaze();drawToll();drawKingFx()}   // the veil covers the Watcher too; the attacks are drawn over it (never hidden)
  drawCounter();
  // particles
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const p of S.parts){const t=gt-p.t0,k=1-t/p.life;ctx.globalAlpha=k;ctx.fillStyle=p.c2?lerpC(p.c,p.c2,t/p.life):p.c;ctx.fillRect(p.x+p.vx*t*30,p.y+p.vy*t*30+p.g*t*t*300,p.r,p.r)}
  ctx.restore();
  drawHelp();
  // pops
  ctx.textAlign='center';ctx.font='800 26px '+LB.FONT.display;
  for(const p of S.pops){const t=gt-p.t0;ctx.globalAlpha=1-t;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillText(p.txt.toUpperCase(),p.x+2,p.y-t*40+2);ctx.fillStyle=p.c;ctx.fillText(p.txt.toUpperCase(),p.x,p.y-t*40)}
  ctx.globalAlpha=1;ctx.restore();
  // vignette & hurt flash
  const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(S.cine)cineOverlay();
  if(S.rings)for(const r of S.rings){const u=1-r.life/SHOCK.ringLife;ctx.save();ctx.globalAlpha=1-u;ctx.strokeStyle=r.c;ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.arc(r.x,r.y,18+120*u,0,Math.PI*2);ctx.stroke();ctx.restore()}
  if(S.flashHit>0){ctx.fillStyle=`rgba(255,255,255,${S.flashHit})`;ctx.fillRect(0,0,W,H)}
  if(S.mode==='play'&&gt-S.roarT<.35){ctx.fillStyle=`rgba(230,250,245,${.3*(1-(gt-S.roarT)/.35)})`;ctx.fillRect(0,0,W,H)}
  const hk=gt-S.hurtT;if(hk<.3){ctx.fillStyle=`rgba(255,40,30,${.25*(1-hk/.3)})`;ctx.fillRect(0,0,W,H)}
  if(S.mode==='ko'){const k=gt-S.koT;if(k<.5){ctx.fillStyle=`rgba(255,255,255,${.5*(1-k/.5)})`;ctx.fillRect(0,0,W,H)}}
}

