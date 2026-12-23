/* ---------- input: the Watcher's states, shared with Ember Bridge (LB.hero, shared/js/16-hero.js) ---------- */
/* ready -> action -> recover -> ready. A press only acts in ready; during the action or the recovery it starts nothing and
   only sets deny (the Watcher's lantern turns red). Each attack is settled at its impact: it is stopped if the Watcher is in his
   action then, or within `grace` of his recovery; a stopped attack sends him back to ready, so a series can be chained.
   Durations (HERO_T) and difficulty (m, rm) are in LB: action = base x m, recovery = base x rm. The gesture depends on the phase:
   block (phase II, the King), dodge (phase I, the Voice), hold (phase III: the guard lasts as long as the button is held, against
   the beams, and wears the stamina out; a beam blocked to its end counts as a stopped attack). The stun after a hit is cut short
   so that the next attack can still be stopped (one hit per mistake). Only the reflections' return is chapter-specific:
   backTurn / backWin = a reflection dodged turns round behind the Watcher (backTurn s) and comes back as a real attack after
   the action + the recovery + backWin s (PROVISIONAL), so it can be dodged again. foolRec = share of the recovery kept after
   such a dodge (half; only in this case, local to this chapter): the reflection comes back right after that shortened recovery. */
const DG={backTurn:.35,backWin:.45,foolRec:.5};
const GESTURE={1:'block',2:'dodge',3:'hold'};   // internal phase number -> gesture (1 the King, 2 the Voice, 3 the Lighthouse)
const gest=()=>GESTURE[S.phase];
function newPl(){return LB.hero.create()}
/* durations for the current phase and difficulty (act, rec, grace, perf, hurt, broken) */
function PT(){return LB.hero.dur(gest())}
function down(){
  if(S.mode!=='play'||S.paused)return;
  ensureAudio();
  $('ward').classList.add('down');S.held=true;
  // the animation dates (guardT, dodgeT) only move when an action starts, never on a refused press
  if(LB.hero.press(S.pl,gest(),gt)){S.guardT=gt;if(S.phase===2)S.dodgeT=gt;if(S.phase===3)play('shield')}
}
function up(){S.held=false;LB.hero.release(S.pl);$('ward').classList.remove('down')}
/* is the attack stopped at its impact? (a shard of the rain gets a wider grace in Hard) */
function stops(th){const gr=th&&th.k==='shard'&&S.d.m<1?RAIN.grace:0;
  if(S.phase===3&&th&&!th.hold){   // a tap threat of the Lighthouse: the usual window of the gesture (LB.hero, action x m); a bubble held past it stops it in Easy only (late release: holdTol after a beam's passage)
    const Z=PD(),p=S.pl;
    if(p.s==='act'&&S.held&&p.t>PT().act&&(Z.tapInBubble||gt-S.holdEnd<=Z.holdTol))return true;
    return LB.hero.stops(p,{graceAdd:gr})}
  return LB.hero.stops(S.pl,{graceAdd:gr})}
/* the Watcher's state over time (phase III: the guard is held while the button is down) */
function plStep(dt){
  const p=S.pl,f3=S.phase===3;
  if(f3)p.stam=1;   // phase III: the shared endurance never trips, the fatigue of the hold is this chapter's (fatStep)
  if(LB.hero.step(p,dt,{gesture:gest(),held:S.held})==='broken'){S.broken=gt+PT().broken;say(_('Your guard is broken.','Ta garde est brisée.'))}
  // dodge aimed at a reflection (fooled): the recovery that follows this action is shortened (DG.foolRec); any other end of the action drops the mark
  if(p.fr){if(p.s==='recover'&&p.rk==='act'){p.rd*=DG.foolRec;p.fr=0}else if(p.s!=='act')p.fr=0}
  S.holding=S.phase===3&&p.s==='act';
  S.domeT0=S.holding&&S.held?(S.domeT0==null?gt:S.domeT0):null;   // since when the gesture is held (dome of phase III, GUARD_FX.dome)
  if(f3)fatStep(dt);
}
/* fatigue of the hold (phase III, decision of 6 Nov 2026): continuous time of the held gesture, back to 0 once released for more than FATIGUE.reset s; past
   fatMax(difficulty) the dome bursts and the Watcher is out of breath (no block, no hold) for PHARE_DIFF.rest s, no HP lost. No gauge: the dome warns by itself (domeWarn). */
function fatStep(dt){const p=S.pl,F=S.fat||(S.fat={t:0,rel:0}),max=fatMax(vdk());
  if(S.holding&&S.held){F.t+=dt;F.rel=0}else{F.rel+=dt;if(F.rel>FATIGUE.reset)F.t=0}
  if(F.t>max){const rest=PD().rest;F.t=0;F.rel=0;p.s='recover';p.t=0;p.rd=rest;p.rk='broken';S.holding=false;S.domeT0=null;S.broken=gt+rest;S.domeBurst=gt;MUSIC.fx('foamBurst');
    burst(HX,GY-50,28,'#bff0ff',8,.7);burst(HX,GY-50,12,'#ffffff',5,.5);play('shatter');say(_('Your guard is broken.','Ta garde est brisée.'))}}
/* the dome warns when the hold has reached FATIGUE.warn of the max */
const domeWarn=()=>S.phase===3&&S.fat&&S.fat.t>=FATIGUE.warn*fatMax(vdk());
/* opacity 0..1 of the dome of the held guard: no dome for a tap (released before GUARD_FX.dome.delay; the tap draws the block, 18-hero-draw.js), then it fades in; none once released */
function domeAlpha(){return S.phase===3&&S.holding&&S.domeT0!=null?LB.domeAlpha(gt-S.domeT0):0}
/* gauge of the action button (decision of 8 Nov 2026, drawn in code, no asset, no text): shown in phase III as soon as the hold is available; fills while the dome
   is held (domeAlpha), the button beats while the first beam waits for the hold (LB.leconBouton). Look: WARD_RING (40-p3-logic.js). */
let wardRingEl=null,wardRingBar=null;
function wardRing(){
  const w=$('ward');if(!w)return;
  if(!wardRingEl){const R=WARD_RING;   // a gauge inside the button: a faint frame (the hold is available) and a bar that loads left to right (no SVG, no asset, no text)
    wardRingEl=document.createElement('div');wardRingEl.setAttribute('aria-hidden','true');
    wardRingEl.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;overflow:hidden;pointer-events:none;display:none;box-shadow:inset 0 0 0 '+R.w+'px rgba('+R.col+','+R.base+')';
    wardRingBar=document.createElement('div');wardRingBar.style.cssText='height:100%;width:0;background:rgba('+R.col+','+R.fill+')';wardRingEl.appendChild(wardRingBar)}
  if(wardRingEl.parentNode!==w){if(getComputedStyle(w).position==='static')w.style.position='relative';w.appendChild(wardRingEl)}   // hud() rewrites the button's text: put the gauge back
  const on=S.phase===3&&S.mode==='play'&&!S.d.trial;
  const R=WARD_RING,wait=on&&!!(S.learn&&S.learn.th&&!S.holding);
  LB.leconBouton(wait);
  if(!on){wardRingEl.style.display='none';return}
  const k=wait?1:domeAlpha();
  wardRingEl.style.display='block';wardRingBar.style.width=(k*100).toFixed(1)+'%'}
/* where a threat of phase III comes from (to turn the arc of a tap towards it) */
function threatSrc(th){
  if(th.k==='bolt')return lampPoses(LX,LY,1)[th.side!=null?th.side:th.seed<.5?0:1];
  if(th.k==='chunk')return TOWER[th.ri].e;
  if(th.k==='ring')return TOWER[RINGS[th.ri%6]].e;
  if(th.k==='spike')return{x:LX-90,y:GY-6};
  if(th.k==='whip')return{x:LX+th.side*44,y:GY-210};
  if(th.k==='anch')return{x:HX+40,y:GY-300};
  if(th.k==='sbl')return th.thr?{x:LX,y:ECY}:{x:th.x,y:26};
  if(th.k==='sonic')return{x:LX-60,y:GY-80};
  if(th.k==='sring')return{x:LX+(th.side?80:-80),y:LY};
  return{x:LX,y:S.form===2?ECY:LY}}

function success(th,perfect){
  th.done=true;th.res='ok';th.okT=gt;th.perfect=perfect;S.okT=gt;
  th.pat.ns=(th.pat.ns||0)+1;if(perfect){th.pat.perf++;S.perfects++;LB.feats.perfect()}
  const ph=S.phase;
  {const s=ph===3?threatSrc(th):null,a=s?Math.atan2(s.y-(GY-80),s.x-(HX+16)):0,r=ph===3?GUARD_FX.arc.r:ph===1?39:54;   /* parfait et critique lisibles (commun : LB.parfait), au point d'impact de la garde */
   LB.parfait.arret(HX+16+Math.cos(a)*r,GY-80+Math.sin(a)*r,GY,!!perfect,th.pat.perf===th.pat.ns)}
  // glas (final assault of phase II): a blocked echo is sent back at the Elder; a glas is countered when all its echoes are blocked (S.glasN: total, not a series)
  if(ph===1&&th.k==='toll'&&th.gid!=null){(S.echoes||(S.echoes=[])).push({t0:gt,x:S.orbX,y:S.orbY});if(S.threats.filter(o=>o.gid===th.gid).every(o=>o.res==='ok'))S.glasN=(S.glasN||0)+1}
  if(ph!==3)S.arc={t0:gt,a:WX.angle(th),perfect:!!perfect};   // planche C2 P1 / P2 : la garde partagée (éclat bleu, ride, cratère) ; dessin seulement (52-fx.js), l'arc du héros reste celui de la phase III
  if(ph===1){burst(HX+55,GY-80,perfect?26:14,perfect?'#f2fffb':'#8fe8d8',perfect?7:5,.5);play('block',perfect);MUSIC.fx('clank')}
  else if(ph===2){S.dodgeOk=gt;S.dodgeFlash=gt;play('dodge',perfect);frzAdd(th)}
  else{   // phase III, a tap: an arc of light turned towards the threat, sparks where it hits (drawHero); the dry snap; the onomatopoeia is unchanged
    const G=GUARD_FX.arc,c={x:HX+16,y:GY-80},s=threatSrc(th),a=Math.atan2(s.y-c.y,s.x-c.x);
    S.arc={t0:gt,a,perfect:!!perfect};burst(c.x+Math.cos(a)*G.r,c.y+Math.sin(a)*G.r,G.sparks+(perfect?8:0),perfect?'#ffffff':'#fff3c4',6,.5);play('snap',perfect)}
}
function hurt(th){
  LB.parfait.fin();
  if(S.mode!=='play')return;
  S.hp=Math.max(0,S.hp-1);S.hits++;LB.feats.hit(th&&th.k);S.hurtT=gt;S.shake=12;
  // stun, cut short so that the next attack can still be stopped (LB.hero.hurt: min(base, max(.14, gap - .2)))
  {let nx=99;for(const o of S.threats)if(o!==th&&!o.done&&o.real!==false){const at=o.hold?o.ta:o.ti;if(at!=null&&at>gt)nx=Math.min(nx,at-gt)}
   LB.hero.hurt(S.pl,nx,{g:gest(),dur:th&&th.k==='shard'?RAIN.hurt:undefined})}
  burst(HX,GY-70,18,'#ff6a5a',5,.55);play('hurt');MUSIC.fx('chunk');hud();
  if(S.hp<=0){LB.feats.lost(2,gpOf(S.phase));S.mode='dead';S.deadT=gt;S.holding=false;MUSIC.fin();play('fall');say(_('The Watcher falls. Defeat.','Le Veilleur tombe. Défaite.'))}
}
/* the riposte's impact, taken from Ember Bridge (30-p2-logic.js qDamage, and qFinalStep for the last blow of a
   phase): screen shake (Ember Bridge amplitude; this chapter shakes ±shake/2, hence x2 when applied), hitstop (game time
   stops, s), white flash (fading flashDecay per s), dull impact sound, a ring (ringLife s) and sparks tinted by phase
   (white turquoise for the Voice, violet for the King, turquoise for the tower), the boss pushed back recoilPx (recovering
   recoilDecay per s), then staggered `hurt` s once the riposte is over. All values taken from Ember Bridge. */
const SHOCK={shake:13,hitstop:.16,flash:.45,   // hitstop .11 -> .16 and flash .4 -> .45 (ripostes given weight, 1 Dec 2026)
  rage:{shake:20,hitstop:.25,flash:.6},   // the hit of a rage counter (S.cnt.big)
 flashDecay:2.2,ringLife:.35,recoilPx:20,recoilDecay:3.5,hurt:.55,
  final:{shake:16,hitstop:.25,flash:.8},
  /* the Voice's three ripostes (volley / rain / wail) keep the shock above (stop, shake, flash of Ember Bridge) and add a
     spell-specific impact on her (sound `fx`, `n` warm sparks of colour `col`); timing and riposte rules unchanged */
  hit:{volley:{fx:'impactLight',col:'#fff4be',n:10},echo:{fx:'impactLight',col:'#fff4be',n:10},cri:{fx:'impactLight',col:'#e6d4ff',n:14},dance:{fx:'impactLight',col:'#fff4be',n:10},rain:{fx:'glints',col:'#fff4be',n:12},wail:{fx:'bellChime',col:'#fff1c8',n:8}},
  tint:{2:['#ffffff','#dffcf6','#8fe8d8'],1:['#ffffff','#e2d2ff','#b48cff'],3:['#ffffff','#b8fff4','#4fe0cc']},
  /* phase III, per form (sound `snd` with `body`, bell or wet fx `fx`, particles `tint` n each of speed `spd`, life `life`, gravity `g`):
     form I = the tower made of the King, rusted metal and bell (metal sparks, bell ring); form II = the jellyfish's own
     matter, soft and gelatinous (dull wet sound, translucent splashes that fall back) */
  form:{1:{snd:'thud',fx:'bellHit',tint:['#ffffff','#ffd9a0','#ff9a4a'],n:[10,16,10],spd:9,life:.6,g:.5},
        2:{snd:'squelch',fx:'jellyHit',tint:['rgba(210,250,255,.55)','rgba(120,225,255,.45)','rgba(90,190,235,.4)'],n:[8,14,14],spd:5,life:.9,g:.9}}};
function damageBoss(n){
  n=LB.bossDmg(S.bossHp,rageAt(),n);LB.parfait.contre(n>=2);   // 2 PV = critique (série entière en parfaits) : les éclats gardés frappent une seconde fois   // never below a rage's HP (a perfect counter deals 2: LB.hitDmg)
  S.bossHp=Math.max(0,S.bossHp-n);S.bossFlash=gt;
  if(S.phase<3){const r=S.bossHp<=0?2:S.cnt?S.cnt.rage|0:0;for(let i=0;i<Math.min(2,r);i++)if(S.ble[i]==null)S.ble[i]=gt}   // le contre d'une rage (1, 2) laisse sa blessure ; le coup final laisse celles qui manquent
  const F=S.bossHp<=0?SHOCK.final:S.cnt&&S.cnt.big?SHOCK.rage:SHOCK,col=SHOCK.tint[S.phase],VH=S.phase===2&&S.cnt?SHOCK.hit[S.cnt.spell]:null;
  S.shake=Math.max(S.shake,F.shake*2);S.hitstop=F.hitstop;S.flashHit=F.flash;S.recoil=1;S.punchT=gt;if(S.cnt)MUSIC.fx(RIPOSTE_FX.tail[S.phase]);if(S.phase===3&&S.cnt&&S.cnt.big&&S.bossHp>0){S.wounds=(S.wounds||0)+1;S.woundT=gt;(S.woundTs||(S.woundTs=[])).push(gt)}   // phase III: a big counter leaves a wound that stays (WOUND_FX)   // punch zoom and the boss's resonance (RIPOSTE_FX)
  const FM=S.phase===3?SHOCK.form[S.form===2?2:1]:null,pw=S.bossHp<=0?1.6:1.2;
  play(FM?FM.snd:'thud',pw);MUSIC.fx(FM?FM.fx:[null,'bellHit','crackGlass'][S.phase]);
  const p=bossCore(),net=propre();if(net);else if(FM)FM.tint.forEach((c,i)=>burst(p.x,p.y,FM.n[i],c,FM.spd,FM.life,FM.g));else col.forEach((c,i)=>burst(p.x,p.y,i?12:10,c,7,.7));(S.rings||(S.rings=[])).push({x:p.x,y:p.y,life:SHOCK.ringLife,c:col[2]});
  if(VH){MUSIC.fx(VH.fx);if(!net)burst(p.x,p.y,VH.n,VH.col,6,.6)}
  hud();
  if(S.bossHp<=0){S.koFin=S.phase===1&&!!S.cnt&&S.cnt.spell==='finish';S.koFinB=false;S.mode='ko';S.koT=gt;MUSIC.fin();S.threats=[];S.pat=null;S.cnt=null;S.holding=false;play('ko');if(S.phase===2){MUSIC.fx('glassRain');MUSIC.fx('explosion')}
    say([null,_('The Rust Elder collapses.',"L'Ancien de Rouille s'effondre."),_('The Hollow Voice\'s mirror shatters.','Le miroir de la Voix Creuse éclate.'),_('The lantern goes dark.','La lanterne s\'éteint.')][S.phase]);
    }
}
/* Parfait et critique lisibles (commun : LB.parfait, shared/js/29-parfait.js) : sons, arrêt sur image et secousse du Chapitre II ; le point visé est le cœur du boss. */
const PF_C={ting:['clochette',1.2],cloche:['cloche',1],shake:16};
LB.parfait.init({son:(n,v,r)=>{const s=PF_C[n];LB.audio.play(s[0],{vol:v*SFX_MASTER,rate:s[1]*r})},stop:d=>{S.hitstop=Math.max(S.hitstop||0,d)},choc:k=>{S.shake=Math.max(S.shake,PF_C.shake*k)},
  cible:()=>{const c=bossCore();return[c.x,c.y]},fixe:()=>LB.motion.reduced()});
/* matter that flies off under a counter (LB.impact): rusted iron, mirror, wet shell */
const MAT2=[null,['#8a5a3c','#4a2c22','#ffb070'],['#cfe6ee','#6f8fa6','#ffffff'],['#3f7d84','#1d3f48','#bff6ff']];LB.impact.T.mat=()=>MAT2[S.phase];
function bossCore(){return S.phase===1?{x:700,y:GY-160}:S.phase===2?{x:730,y:150}:S.form===2?{x:LX,y:ECY}:{x:LX,y:LY}}

