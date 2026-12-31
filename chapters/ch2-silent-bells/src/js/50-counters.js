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
   FRZ: the pieces a dodge leaves to the Watcher (glide = s to reach the lantern, halo, cap = pieces drawn, ring = ripple of the lantern, fadeOff); pearl.tight, gerbe.from, dome.r = marks of
   the trails left in the water (52-fx.js). */
const KH=CNT2.from+(CNT2.to-CNT2.from)/CNT2.reach;
const FRZ={glide:.3,halo:[26,8],cap:8,ring:.3,fadeOff:.4,
  pearl:{tight:.4},gerbe:{from:.04},dome:{r:170}};
const frzLamp=()=>({x:S.orbX||HX+40,y:S.orbY||HY-40});
/* a dodged piece of a volley (pearl) or of a rain (drawn into the lantern) is kept (called by success, phase II) */
function frzAdd(th){const sp=th.pat&&th.pat.spell,kd=sp==='volley'&&(th.k==='orb'||th.k==='back')?'p':sp==='rain'&&th.k==='shard'?'s':null;if(!kd)return;const L=S.frz||(S.frz=[]);L.push({t:gt,i:L.length,kd})}
/* aftermath of the rage counters (Echoes, Cry, mirror dance), only after the series is closed: end = k at which it stops (the riposte lasts until 1) */
/* the great arch behind the Voice, which cracks at the counter of the Cry */
const ARCH_C={x:MIR_CX,y:110};
/* the Voice's ripostes are drawn on their own k scale (impact at KH); with the longer ripostes (R_CNT) the game's k is mapped so that KH falls on the real hit */
const cnt2k=(c,k)=>{const h=c.hitAt/c.dur;return k<h?k*KH/h:KH+(k-h)*(1-KH)/(1-h)};
/* the ripostes with their own staging (Voice: 51-voix-contres.js, Elder: 37-ancien-gestes.js): no white veil, no ring, no common sparks, the body reacts by itself */
const propre=()=>!!S.rip||S.phase===2||PHC.joue()||FDC.joue()||!!AG.joue()||!!S.cnt&&S.phase===1&&S.cnt.spell==='rust';
/* every riposte: the Watcher raises his staff until the hit, then thrusts (RIPOSTE_FX.arm) */
/* the body of the Watcher during a counter (LB.contre.corpsTir): he gathers himself, then his whole body throws. cntJet: instant of the throw in a staff curve
   (share of the hit), its sharpest key; null when the staff only rings. The staff keeps its own curve, so the arm of corpsTir is left out. */
const TIR={penche:.55,tenu:.35,mini:.22};
const cntJet=B=>{if(B.jet===undefined){let m=.5;B.jet=null;B.a.forEach((q,i)=>{const d=i?q[1]-B.a[i-1][1]:0;if(q[2]&&d>m){m=d;B.jet=q[0]}})}return B.jet};
const corpsContre=(e,T)=>{if(T==null||T<TIR.mini)return null;const o=LB.contre.corpsTir(e,T,T+TIR.tenu);o.q*=TIR.penche;o.bras=0;return o};
function riposteArm(){if(S.rip)return;const c=S.cnt,A=RIPOSTE_FX.arm;if(S.mode!=='play'||S.cine)return;if(!c){if(S.armSet){S.armSet=0;S.heroPose=S.heroAnim=null}return}
  const e=gt-c.t,h=c.hitAt;S.armSet=1;if(propre()){S.heroPose=(S.phase===2?RV:S.phase===3?S.form===2?FDC:PHC:AG).bras(c,e,h);S.heroAnim=corpsContre(e,S.heroPose.jet);return}
  S.heroPose=e<h?{staffA:lerp(A.rest,A.up,eio(clamp(e/h,0,1))),lean:-.05*clamp(e/h,0,1)}:e<h+A.thrust?{staffA:lerp(A.up,A.hit,eout(clamp((e-h)/.1,0,1))),lean:.08*(1-clamp((e-h)/A.thrust,0,1))}:{staffA:lerp(A.hit,A.rest,clamp((e-h-A.thrust)/.3,0,1)),lean:0}}
function counterVariantFx(){
  riposteArm();
  const c=S.cnt;if(c&&c.k===1)return kingCounterFx(c);
  if(!c||c.k!==2)return;const k=cnt2k(c,(gt-c.t)/c.dur);
  if(k>=CNT2.from&&!c.s1){c.s1=1;if(c.spell==='wail')MUSIC.fx('bellChime')}
  if(c.spell==='rain'&&!c.s2&&(k-CNT2.from)/(CNT2.to-CNT2.from)>=1/CNT2.reach){c.s2=1;MUSIC.fx('glints')}}
const FLARE_T=['rgba(240,174,72,.8)','#ffdf92','#fffbea'],RING_T=['','#fff6dc'];
function drawCounter(){
  if(S.phase===2){RV.contre();return}
  if(AG.joue()){AG.contre();return}
  if(PHC.joue()){PHC.contre(false);return}   // le Phare (51-phare-contres.js) ; la marée passe derrière le Veilleur
  if(FDC.joue()){FDC.contre(false);return}   // la Sans-Fond (51-fond-contres.js)
  if(!S.cnt)return;const k=(gt-S.cnt.t)/S.cnt.dur;ctx.save();ctx.globalCompositeOperation='lighter';
  {const e=gt-S.cnt.t,Z=RIPOSTE_FX;if(e<Z.flare){const u=e/Z.flare;ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1-u*u;LB.matiere.rais(ctx,S.orbX,S.orbY,5,40+70*u,11,.3+u*.5,6.5*(1-u*.7),FLARE_T);LB.fx.foyer(ctx,S.orbX,S.orbY,17*(1-u*.5),e*4,FLARE_T);ctx.restore()}}   // every riposte: the lantern flares at the launch (no common ray: each counter keeps its own drawing)
  if(S.cnt.k===1)ANFX.counter(k);   // one counter per spell of the Elder (36-ancien-sorts.js)
  ctx.restore();
}

/* ---------- visual help ---------- */
/* the cue (LB.cue.track, shared/js/28-ui.js; decision docs/decisions/2026-12-19-aide-visuelle-frise.md): one frieze above the Watcher for the
   whole series: a real attack = a press, a beam or a held spell = a hold (ta to tb), a reflection = nothing to do. CUE_Y: height of the
   frieze above the feet, per internal phase. */
const CUE_Y={1:208,2:208,3:214};
/* displayed phases II (Elder, internal 1) and III (Lighthouse, internal 3): the Watcher and the boss stand mid-floor (A18: AV = 32 px lower than the floor's back edge); the scenery stays put, everything else of the frame (shadows, spells, impacts, counters, cues) follows */
const ACT_DY={1:32,get 2(){return Math.round(ACT_P1*(S.dyK||0)*10)/10},3:32},ACT_P1=16,ACT_DYT={t:0,d:.45};   /* phase I (la Voix) : le Veilleur et la Voix descendent de ACT_P1 px, le décor et l'eau restent ; 0 pendant les cinématiques (calées sur l'ancien sol) */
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
  {const d=Math.min(.1,Math.max(0,rt-ACT_DYT.t));ACT_DYT.t=rt;const k=S.dyK||0,but=S.cine&&S.phase===2&&S.cine.k==='in'?0:1;S.dyK=but>k?Math.min(1,k+d/ACT_DYT.d):Math.max(0,k-d/ACT_DYT.d)}   // la descente (phase I) se fait en douceur au sortir de l'entrée (calée sur l'ancien sol) ; la mort et les contres restent en bas
  VUE.x=W/2;VUE.y=H/2;VUE.z=1;
  ctx.setTransform(SC,0,0,SC,0,0);DYN.pas();
  const F_=RIP.avant();
  if(S.mode==='epilogue'||S.mode==='prologue'){ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);return}   // drawn by LB.cine in its own frame (74-flow.js)
  if(S.mode==='card'&&S.still){ctx.save();drawStill(S.still);ctx.restore();const vs=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vs.addColorStop(0,'rgba(0,0,0,0)');vs.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vs;ctx.fillRect(0,0,W,H);return}
  ctx.save();
  if(S.shake>.3&&LB.access.get('shake'))ctx.translate((Math.random()-.5)*S.shake,(Math.random()-.5)*S.shake);
  DYN.cam();RIP.cadre(ctx,F_);
  const ph=S.phase;
  if(S.punchT!=null&&!S.cine&&!DYN.tfOn()){const u=(gt-S.punchT)/RIPOSTE_FX.punch.d;if(u>=0&&u<1){const c=bossCore(),z=1+RIPOSTE_FX.punch.z*(1-u)*(1-u),cy=c.y+ACT_DY[ph];ctx.translate(c.x,cy);ctx.scale(z,z);ctx.translate(-c.x,-cy)}}   // the hit of a riposte: a small zoom on the boss (always >= 1: the scenery still covers the frame)
  if(S.cine&&ph===2){Object.assign(VUE,(S.cine.k==='in'?EV:MV).cam(gt-S.cine.t0));ctx.translate(W/2,H/2);ctx.scale(VUE.z,VUE.z);ctx.translate(-VUE.x,-VUE.y)}   // l'entrée et la défaite de la Voix (86-cine-voix-*.js)
  if(S.cine&&ph===1&&S.cine.k==='in'){const c=CA.cam(gt-S.cine.t0);if(c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.vx,-c.vy)}}   // the view follows the Watcher's fall, then pulls back (86-cine-ancien.js)
  if(S.cine&&ph===1&&S.cine.k==='out'){const c=AM.cam(gt-S.cine.t0);ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.x,-c.y)}   // la défaite de l'Ancien (86-cine-ancien-mort.js)
  if(S.cine&&ph===3&&S.cine.k==='in'){const c=DA3().cam(gt-S.cine.t0);ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.x,-c.y)}   // l'entrée du Phare (86-cine-phare-entree.js)
  if(S.cine&&ph===3&&S.cine.k==='p2'){const c=DA4().NAI.cam(gt-S.cine.t0);ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-c.x,-c.y)}   // le passage à la Sans-Fond (86-cine-fond-naissance.js)
  if(S.cine&&ph===3&&S.cine.k==='out'){const c=outCam(gt-S.cine.t0);if(c&&c.z>1){ctx.translate(W/2,H/2);ctx.scale(c.z,c.z);ctx.translate(-clamp(c.x,W/2/c.z,W-W/2/c.z),-clamp(c.y,H/2/c.z,H-H/2/c.z))}}const bords=LB.ailes.bords(ctx);   // maquette A12, plan final : serré sur la fêlure, lent recul (84-cine-phases.js) ; la vue reste dans le cadre
  [bg1,RAGE.salle,bg3][ph-1]();
  ctx.save();ctx.translate(0,ACT_DY[ph]);
  if(ph===2&&ACT_DY[2]){ctx.save();ctx.translate(0,-ACT_DY[2]);mirrorNappe(ACT_DY[2]);ctx.restore()}   // la nappe d'eau et le reflet du décor : collés à la marche, avant les personnages
  {const L=RIP.lieu();if(L&&L.sol)L.sol(ctx,RIP.u)}RIP.reste(ctx);if(F_&&!(S.cine&&F_.milieu&&S.cine.k==='p2'))F_.fond(ctx,RIP.u);RIP.verriere(ctx);cineNuit();
  if(S.cine){if(F_&&F_.cine)RIP.boite(F_,RIP.u,cineBoss);else cineBoss()}
  else{if(ph===1)WX.water(1);   // planche C2 P2 : l'eau de cale (sous les personnages)
    const rc=(S.mode==='play'||S.mode==='ko')?S.recoil*SHOCK.recoilPx:0,hk=gt-(S.bossHurtT==null?-9:S.bossHurtT),hu=hk>=0&&hk<SHOCK.hurt?Math.sin(Math.PI*hk/SHOCK.hurt):0;
    const body=f=>{if(F_){RIP.boite(F_,RIP.u,f);return}if(!rc&&!hu||ph===3||propre()){f();return}const c=bossCore();ctx.save();ctx.translate(c.x+rc,GY);ctx.rotate(hu*.035);ctx.translate(-c.x,-GY);f();ctx.restore()};
    if(ph===1){ANFX.murSol();body(drawBoss1);ANFX.rust()}
    else if(ph===2){RV.fond();RONDE.passe(true,true);body(drawBoss2)}
    else{const D=S.form===2?P4DA:P3DA;const P=PHC.joue();if(P&&!F_)PHC.fond();body(D.tour);if(D.ok()){if(P)PHC.sorts();D.fx();if(P&&!F_)PHC.contre(true);if(FDC.joue()&&!F_)FDC.contre(true)}}}   // cartes (entrée de phase, défaite), KO et combat : la même tour (43-p3-da-game.js, 46-p3-form2-da-game.js)
  if(ph===2){RONDE.passe(true);RV.perles(true)}   // ce qui tourne autour du Veilleur passe d'abord derrière lui
  if(F_&&F_.milieu)F_.milieu(ctx,RIP.u);if(F_&&F_.avant)F_.avant(ctx,RIP.u);
  ctx.save();ctx.translate(S.heroDX||0,S.heroDY||0);RAGE.heros(drawHero);ctx.restore();
  if(ph!==3&&!S.cine)WX.garde();   // planche C2 P1 / P2 : la garde partagée avec la phase III (éclat bleu à la pointe de l'arc, ride, cratère)
  if(ph===1)CA.rim();
  if(S.post){const f=S.post;S.post=null;f()}
  if(ph===2){ctx.save();ctx.translate(0,-ACT_DY[2]);hatchRing();ctx.restore()}
  if(ph===2){if(ACT_DY[2]){ctx.save();ctx.translate(0,-ACT_DY[2]);mirrorPersos(ACT_DY[2]);ctx.restore()}else mirrorFloor();if(S.cine)S.cine.k==='out'?MV.sous(gt-S.cine.t0):EV.onde(gt-S.cine.t0)}
  if(ph===2&&!S.cine)WX.water(2);   // planche C2 P1 : l'eau du sol de la salle (le reflet des miroirs vient d'être posé)
  if(ph===2){ctx.save();ctx.translate(0,-ACT_DY[2]);DEC.SALLE.avant(ctx);DEC.SALLE.vieAvant(ctx,rt);ctx.restore();drawOrbs()}   // premier plan de la salle (arc proche, coins) : sous les attaques
  if(ph===1){ctx.save();ctx.translate(0,-ACT_DY[1]);DEC.CALE.avant(ctx);DEC.CALE.vieAvant(ctx,rt);ctx.restore()}   // premier plan de la cale (épontille, coins, crochet) : sous le voile et les attaques
  if(ph===3&&DEC.RECIFS.passe()){ctx.save();ctx.translate(0,GY-NV.G-ACT_DY[3]);DEC.RECIFS.avant(ctx,rt);ctx.restore()}   // la coque proche des récifs : le Veilleur entre en passant derrière elle
  if(ph===1&&!S.cine){ANFX.haze();WX.film();ANFX.toll();drawKingFx()}   // the veil covers the Watcher too; the attacks are drawn over it (never hidden)
  RAGE.devant();   // réveil de rage (52-rages.js) : l'eau, le gong, l'air qui plie
  if(F_)F_.dev(ctx,RIP.u);else drawCounter();
  // particles
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const p of S.parts){const t=gt-p.t0,k=1-t/p.life;ctx.globalAlpha=k;ctx.fillStyle=p.c2?lerpC(p.c,p.c2,t/p.life):p.c;drawPart(ctx,p,t,k)}
  ctx.restore();
  DYN.braises();
  drawHelp();
  ctx.globalAlpha=1;ctx.restore();ctx.restore();bords();
  // vignette & hurt flash
  const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  if(S.cine)cineOverlay();
  if(S.rings&&!propre()&&!F_)for(const r of S.rings){const u=1-r.life/SHOCK.ringLife;ctx.save();ctx.translate(0,ACT_DY[ph]);RING_T[0]=r.c;LB.fx.onde(ctx,r.x,r.y,18+120*u,18+120*u,Math.max(.01,u),13,RING_T,r.x);ctx.restore()}
  if(S.flashHit>0&&!propre()&&!F_){const h=heartPos();LB.matiere.lueur(ctx,h.x,h.y,560,'255,244,214',S.flashHit*LB.access.voile())}
  if(S.mode==='play'&&S.phase===3&&S.form===2&&gt-S.roarT<.35){   // la Sans-Fond seule : les trois autres ont leur réveil (52-rages.js)
    const h=heartPos();LB.matiere.lueur(ctx,h.x,h.y-60,620,'214,248,240',.34*(1-(gt-S.roarT)/.35)*LB.access.voile())}
  LB.fx.touche(ctx,gt-S.hurtT);
}

