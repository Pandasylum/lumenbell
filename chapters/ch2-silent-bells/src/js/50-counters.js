/* ---------- counters ---------- */
/* phase I riposte: window of the laser / wave (share of the riposte), and the part of it the head needs to reach the Voice */
const CNT2={from:.22,to:.7,reach:3};
/* the maquette's ripostes (docs/decisions/da/maquette-a14-gestes.html, RIP): same window and same hit moment, only the drawing changes.
   bz = point of a quadratic curve; the light of each riposte is born at the Watcher's hit point and flies to the Voice's face */
const bz=(a,m,b,q)=>({x:(1-q)*(1-q)*a.x+2*(1-q)*q*m.x+q*q*b.x,y:(1-q)*(1-q)*a.y+2*(1-q)*q*m.y+q*q*b.y});
const hitPt=()=>({x:HX+30,y:HY-6});
/* Counters of the Hollow Voice (phase I, internal phase 2): ONE counter per spell, amber only (violet belongs to the attacks), one simple shape and one main movement each, nothing that
   hides an incoming attack or looks like a projectile, no full-screen flash. Same window as every riposte (CNT2), same impact instant (KH, share of the riposte): everything that
   leads to the impact happens between 0 and KH (about .4 s), the impact itself and its aftermath between KH and CNT2.to. Damage, windows, durations unchanged: only the drawing.
   The drawing is in 51-voix-contres.js.
   FRZ: to tune by eye (pearl r / rx / ry / cy = size, ellipse and height of the ring round the Watcher, tight / tf = share of the run spent tightening and the size it tightens to, spin = rad/s,
   gap = rad between two pearls, show = s to appear; gerbe n + per x pieces, max; dome r = radius; crack = cracks of the great arch; dance: from = k of the first bounce, mirrors = number of mirrors). */
const KH=CNT2.from+(CNT2.to-CNT2.from)/CNT2.reach;
const FRZ={glide:.3,halo:[26,8],cap:8,ring:.3,fadeOff:.4,
  pearl:{r:12,rx:92,ry:72,cy:-16,spin:.9,gap:1.15,show:.3,tight:.4,tf:.35},
  gerbe:{from:.04,n:5,per:3,max:18},
  dome:{r:170},crack:{n:9,len:90,grow:.3,fade:.72},
  dance:{from:.02,mirrors:3,fade:.25}};
const frzLamp=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40});
/* a dodged piece of a volley (pearl) or of a rain (drawn into the lantern) is kept (called by success, phase II) */
function frzAdd(th){const sp=th.pat&&th.pat.spell,kd=sp==='volley'&&(th.k==='orb'||th.k==='back')?'p':sp==='rain'&&th.k==='shard'?'s':null;if(!kd)return;const L=S.frz||(S.frz=[]);L.push({t:gt,i:L.length,kd})}
/* rage counters, built in three reusable pieces (the maquette's charge / apotheose, in the riposte's own k scale, no sound):
   chargeFx = the lantern gathers light (rays closing in, rings, white core) between ka and kb; apotheoseFx = the burst on the Voice
   after the hit (pillar, rays, rings, spark motes) between kb and kc. Phases II and III reuse them with their own windows. */
function chargeFx(k,ka,kb,x,y,dark){
  const u=(k-ka)/(kb-ka);if(u<=0||u>=1)return;const o=Math.min(1,u*4,(1-u)*6+.2);
  if(dark){ctx.save();ctx.globalCompositeOperation='source-over';ctx.fillStyle=`rgba(1,3,12,${dark*o})`;ctx.fillRect(0,0,W,H);ctx.restore()}   // the room darkens round the gathering light (maquette: charge)
  glowC(x,y,150,'255,200,90',.55*o);
  for(let i=0;i<30;i++){const a=i*2.399,q=(u*2.2+i*.137)%1,r=(1-q)*(150+(i%7)*26),r2=r+14+26*q;
    ctx.strokeStyle=`rgba(255,214,120,${q*o})`;ctx.lineWidth=1.5+2.5*q;ctx.beginPath();ctx.moveTo(x+Math.cos(a)*r2,y+Math.sin(a)*r2);ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);ctx.stroke()}
  for(let i=0;i<3;i++){const q=(u*2.4+i/3)%1,r=120*(1-q)+8;ctx.strokeStyle=`rgba(255,214,120,${.9*q*o})`;ctx.lineWidth=2+3*q;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}
  glowC(x,y,30+80*u,'255,252,230',u*o);glowC(x,y,12+16*u,'255,253,240',u)}
function apotheoseFx(k,kb,kc,x,y,flash){
  const u=(k-kb)/(kc-kb);if(u<0||u>1)return;const a=1-clamp((u-.1)/.5,0,1),w=130*eout(clamp(u/.1,0,1))*a;
  if(a>0){const g=ctx.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'rgba(255,200,90,0)');g.addColorStop(.5,`rgba(255,255,244,${a})`);g.addColorStop(1,'rgba(255,200,90,0)');ctx.fillStyle=g;ctx.fillRect(x-w,0,w*2,GY+10);
    for(let i=0;i<18;i++){const an=i*Math.PI*2/18+.13,r0=22+240*u,r1=r0+(i%3?80:170)*a;ctx.strokeStyle=`rgba(255,226,140,${a})`;ctx.lineWidth=(i%3?3:6)*a;ctx.beginPath();ctx.moveTo(x+Math.cos(an)*r0,y+Math.sin(an)*r0);ctx.lineTo(x+Math.cos(an)*r1,y+Math.sin(an)*r1);ctx.stroke()}}
  for(let i=0;i<3;i++){const v=(u-i*.12)/.6;if(v>0&&v<1){const r=30+330*eout(v);ctx.strokeStyle=`rgba(255,226,140,${1-v})`;ctx.lineWidth=14*(1-v)+1;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke()}}
  for(let i=0;i<30;i++){const px=x+((i*97)%300-150)+Math.sin(u*5+i)*10,py=y+80-((i*53)%140)-u*(50+(i%5)*30),al=(1-clamp((u-.6)/.4,0,1))*clamp(u/.15,0,1);glowC(px,py,5+(i%3)*2,'255,236,170',.9*al)}
  if(u<.2)glowC(x,y,260,'255,248,220',.5*(1-u/.2));
  if(flash&&u<.3){ctx.fillStyle=`rgba(255,248,220,${.45*(1-u/.3)})`;ctx.fillRect(-30,-30,W+60,H+60)}}   // white flash over the whole screen (maquette: apotheose); phase I only (flash = true)
/* aftermath of the rage counters (Echoes, Cry, mirror dance), only after the series is closed: end = k at which it stops (the riposte lasts until 1) */
const SPEC={end:.88};
const specT=(k,a)=>(k-(a==null?KH:a))/(SPEC.end-(a==null?KH:a));
/* the great arch behind the Voice, which cracks at the counter of the Cry */
const ARCH_C={x:MIR_CX,y:110};
/* the Voice's ripostes are drawn on their own k scale (impact at KH); with the longer ripostes (R_CNT) the game's k is mapped so that KH falls on the real hit */
const cnt2k=(c,k)=>{const h=c.hitAt/c.dur;return k<h?k*KH/h:KH+(k-h)*(1-KH)/(1-h)};
/* every riposte: the Watcher raises his staff until the hit, then thrusts (RIPOSTE_FX.arm) */
function riposteArm(){const c=S.cnt,A=RIPOSTE_FX.arm;if(S.mode!=='play'||S.cine)return;if(!c){if(S.armSet){S.armSet=0;S.heroPose=null}return}
  const e=gt-c.t,h=c.hitAt;S.armSet=1;
  S.heroPose=e<h?{staffA:lerp(A.rest,A.up,eio(clamp(e/h,0,1))),lean:-.05*clamp(e/h,0,1)}:e<h+A.thrust?{staffA:lerp(A.up,A.hit,eout(clamp((e-h)/.1,0,1))),lean:.08*(1-clamp((e-h)/A.thrust,0,1))}:{staffA:lerp(A.hit,A.rest,clamp((e-h-A.thrust)/.3,0,1)),lean:0}}
function counterVariantFx(){
  riposteArm();
  const c=S.cnt;if(c&&c.k===1)return kingCounterFx(c);
  if(!c||c.k!==2)return;const k=cnt2k(c,(gt-c.t)/c.dur);
  if(k>=CNT2.from&&!c.s1){c.s1=1;if(c.spell==='wail')MUSIC.fx('bellChime')}
  if(c.spell==='rain'&&!c.s2&&(k-CNT2.from)/(CNT2.to-CNT2.from)>=1/CNT2.reach){c.s2=1;MUSIC.fx('glints')}}
function drawCounter(){
  if(!S.cnt)return;const k0=(gt-S.cnt.t)/S.cnt.dur,k=S.cnt.k===2?cnt2k(S.cnt,k0):k0;ctx.save();ctx.globalCompositeOperation='lighter';
  {const e=gt-S.cnt.t,Z=RIPOSTE_FX;if(e<Z.flare)glow(S.orbX,S.orbY,60+90*(e/Z.flare),'rgba(255,240,190,.95)',.9*(1-e/Z.flare))}   // every riposte: the lantern flares at the launch (no common ray: each counter keeps its own drawing)
  if(S.cnt.k===1)counterKing(k);   // one counter per spell of the Elder (38-spells.js)
  else if(S.cnt.k===2){
    /* phase I riposte, one variant per spell (same window and same hit moment, only the drawing and the sound change):
       see the table FRZ above: one amber counter per spell */
    const sp=S.cnt.spell;
    if(sp==='rain')counterRain(k);else if(sp==='wail')counterWail(k);else if(sp==='echo')counterEcho(k);else if(sp==='cri')counterCri(k);else if(sp==='dance')counterDance(k);
    else counterVolley(k)}
  else if(S.cnt.k===3&&!P4DA.ok())counter3(k);   // 40-p3-logic.js
  ctx.restore();
}

/* ---------- visual help ---------- */
/* the cue (LB.cue.track, shared/js/28-ui.js; decision docs/decisions/2026-12-19-aide-visuelle-frise.md): one frieze above the Watcher for the
   whole series: a real attack = a press, a beam or a held spell = a hold (ta to tb), a reflection = nothing to do. CUE_Y: height of the
   frieze above the feet, per internal phase (in phase III the stamina bar sits at 206, the frieze goes above it). */
const CUE_Y={1:208,2:208,3:214};
/* displayed phases II (Elder, internal 1) and III (Lighthouse, internal 3): the Watcher and the boss stand mid-floor (A18: AV = 32 px lower than the floor's back edge); the scenery stays put, everything else of the frame (shadows, spells, impacts, counters, cues) follows */
const ACT_DY={1:32,2:0,3:32};
function drawHelp(){
  if(!LB.help.on()||S.mode!=='play')return;
  const m=[],A=PT().act;
  for(const th of S.threats){
    if(th.done)continue;
    if(th.hold){if(th.ta!=null&&th.tb!=null)m.push({a:th.ta-gt,b:th.tb-gt,g:'hold'});continue}
    if(th.ti==null)continue;
    m.push({a:th.ti-gt,b:th.ti-gt,g:th.real===false?'still':'tap'});
  }
  LB.cue.track(ctx,HX,GY-CUE_Y[S.phase],m,A,S.pl.s==='act');
}

function draw(){
  ctx.setTransform(SC,0,0,SC,0,0);DYN.pas();
  if(S.mode==='epilogue'||S.mode==='prologue'){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);return}   // drawn by LB.cine in its own frame (74-flow.js)
  if(S.mode==='card'&&S.still){ctx.save();drawStill(S.still);ctx.restore();const vs=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vs.addColorStop(0,'rgba(0,0,0,0)');vs.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vs;ctx.fillRect(0,0,W,H);return}
  ctx.save();
  if(S.shake>.3)ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);
  DYN.cam();
  const ph=S.phase;
  if(S.punchT!=null&&!S.cine&&!DYN.tfOn()){const u=(gt-S.punchT)/RIPOSTE_FX.punch.d;if(u>=0&&u<1){const c=bossCore(),z=1+RIPOSTE_FX.punch.z*(1-u)*(1-u),cy=c.y+ACT_DY[ph];ctx.translate(c.x,cy);ctx.scale(z,z);ctx.translate(-c.x,-cy)}}   // the hit of a riposte: a small zoom on the boss (always >= 1: the scenery still covers the frame)
  if(S.cine&&ph===1&&S.cine.k==='in'){const c=CA.cam(gt-S.cine.t0);if(c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.vx,-c.vy)}}   // maquette A15: the view pulls back from the hatch
  if(S.cine&&ph===3&&S.cine.k==='in'){const C=CINE_P3,z=1+(C.revealZ-1)*(1-eio(clamp((gt-S.cine.t0)/C.reveal,0,1)));if(z>1){ctx.translate(C.revealX,C.revealY);ctx.scale(z,z);ctx.translate(-C.revealX,-C.revealY)}}
  if(S.cine&&ph===3&&S.cine.k==='out'){const c=outCam(gt-S.cine.t0);if(c&&c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-clamp(c.x,W/2/c.z,W-W/2/c.z),-clamp(c.y,H/2/c.z,H-H/2/c.z))}}   // maquette A12, plan final : serré sur la fêlure, lent recul (84-cine-phases.js) ; la vue reste dans le cadre
  [bg1,bg2,bg3][ph-1]();
  ctx.save();ctx.translate(0,ACT_DY[ph]);
  cineNuit();
  if(S.cine)cineBoss();
  else{if(ph===1)WX.water(1);   // planche C2 P2 : l'eau de cale (sous les personnages)
    const rc=(S.mode==='play'||S.mode==='ko')?S.recoil*SHOCK.recoilPx:0,hk=gt-(S.bossHurtT==null?-9:S.bossHurtT),hu=hk>=0&&hk<SHOCK.hurt?Math.sin(Math.PI*hk/SHOCK.hurt):0;
    const body=f=>{if(!rc&&!hu){f();return}const c=bossCore();ctx.save();ctx.translate(c.x+rc,GY);ctx.rotate(hu*.035);ctx.translate(-c.x,-GY);f();ctx.restore()};
    if(ph===1){body(drawBoss1);drawRust()}
    else if(ph===2){body(drawBoss2)}
    else if(S.form===2){if(P4DA.ok()){body(P4DA.tour);P4DA.fx()}else if(S.mode==='card')body(P4DA.tour);else body(drawEclGame)}else if(P3DA.ok()){body(P3DA.tour);P3DA.fx()}else if(S.mode==='card')body(P3DA.tour);else{   // cards (phase entry, defeat): the same Lighthouse / Bottomless as the fight, never the old drawing
      beaconHide();body(drawBoss3);drawBeacon();drawBeaconFx()}}   // form I: the KO too is drawn with the fight's tower (as the start of the transition: no cut to the old renderer)
  if(S.mode!=='dead'||gt-S.deadT<.6){ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);drawHero();ctx.restore()}
  else{ell(HX,GY+2,30,6,'rgba(0,0,0,.45)');ctx.save();ctx.translate(HX,GY);ctx.rotate(-Math.PI/2*.9);ctx.translate(-HX,-GY);heroShape(HX,GY,'down',{},.3);ctx.restore()}
  if(ph!==3&&!S.cine)WX.garde();   // planche C2 P1 / P2 : la garde partagée avec la phase III (éclat bleu à la pointe de l'arc, ride, cratère)
  if(ph===1){CA.rim();finishFall()}
  if(S.post){const f=S.post;S.post=null;f()}
  if(ph===2)hatchRing();
  if(ph===2){mirrorFloor();if(S.cine&&S.cine.k==='out')sinkGlow(gt-S.cine.t0);if(S.cine&&S.cine.k==='in')CV.ripple(CV.tm(gt-S.cine.t0),voicePos(0))}
  if(ph===2&&!S.cine)WX.water(2);   // planche C2 P1 : l'eau du sol de la salle (le reflet des miroirs vient d'être posé)
  if(ph===2){DEC.SALLE.avant(ctx);DEC.SALLE.vieAvant(ctx,rt);drawOrbs()}   // premier plan de la salle (arc proche, coins) : sous les attaques
  if(ph===1){ctx.save();ctx.translate(0,-ACT_DY[1]);DEC.CALE.avant(ctx);DEC.CALE.vieAvant(ctx,rt);ctx.restore()}   // premier plan de la cale (épontille, coins, crochet) : sous le voile et les attaques
  if(ph===1&&!S.cine){drawRustHaze();WX.film();drawToll();drawKingFx()}   // the veil covers the Watcher too; the attacks are drawn over it (never hidden)
  drawCounter();
  // particles
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const p of S.parts){const t=gt-p.t0,k=1-t/p.life;ctx.globalAlpha=k;ctx.fillStyle=p.c2?lerpC(p.c,p.c2,t/p.life):p.c;ctx.fillRect(p.x+p.vx*t*30,p.y+p.vy*t*30+p.g*t*t*300,p.r,p.r)}
  ctx.restore();
  DYN.braises();
  drawHelp();
  ctx.globalAlpha=1;ctx.restore();ctx.restore();
  // vignette & hurt flash
  const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(S.cine)cineOverlay();
  if(S.rings)for(const r of S.rings){const u=1-r.life/SHOCK.ringLife;ctx.save();ctx.translate(0,ACT_DY[ph]);ctx.globalAlpha=1-u;ctx.strokeStyle=r.c;ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.arc(r.x,r.y,18+120*u,0,Math.PI*2);ctx.stroke();ctx.restore()}
  if(S.flashHit>0){ctx.fillStyle=`rgba(255,255,255,${S.flashHit})`;ctx.fillRect(0,0,W,H)}
  if(S.mode==='play'&&gt-S.roarT<.35){ctx.fillStyle=`rgba(230,250,245,${.3*(1-(gt-S.roarT)/.35)})`;ctx.fillRect(0,0,W,H)}
  const hk=gt-S.hurtT;if(hk<.3){ctx.fillStyle=`rgba(255,40,30,${.25*(1-hk/.3)})`;ctx.fillRect(0,0,W,H)}
}

