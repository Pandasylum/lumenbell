/* ---------- hero ---------- */
/* The Watcher is the one of the whole series, drawn by shared/js/20-watcher.js (LB.drawWatcher: helm with its visor, tabard with
   the lantern emblem, lantern-sceptre with its small bell; poses in LB.WATCHER_POSES; breathing as decided on 28 October). This
   chapter only picks the pose from its own state and adds its own effects: the shield of the block (LB.drawBlock, as in Ember
   Bridge), the dome of the held guard, afterimages, the red flash of a hit, the help bars. */
function drawHero(){
  const ph=S.phase,p=S.pl,play=S.mode==='play';
  let ox=0,tint=0,pose='idle',o={k:1};
  const hk=gt-S.hurtT;if(hk<.4){const k=1-hk/.4;ox=-16*k;tint=k;pose='hurt';o={k}}
  if(ph===1&&!S.tenir&&p.s==='act'&&play){pose='block';o={k:clamp(p.t/LB.WATCHER_T.raise,0,1)}}
  if(ph===2){const g=gt-S.dodgeT;if(g<.38){pose='dodgeSide';o={k:Math.sin(Math.PI*g/.38)}}}
  const tap3=(ph===3||S.tenir)&&play&&p.s==='act'&&!S.held;   // hold gesture, tap: the same block as in phase II (pose + shield, HERO_T act); the hold (button down) keeps its pose and its dome
  if(S.holding){if(tap3){pose='block';o={k:clamp(p.t/LB.WATCHER_T.raise,0,1)}}else{pose='hold';o={}}}
  if(ph===3&&gt<S.broken){pose='hurt';o={k:1}}
  if(S.cnt){pose='cast';o={rot:.06}}   // the counters of the Elder (spells of the Elder: 38-spells.js, counterKing) and of the other bosses: the sceptre raised
  if(S.heroVit){pose='walk';o={vit:S.heroVit}}
  if(S.heroW){pose=S.heroW.pose;o=S.heroW.o}   // a pose given by a cinematic (death of the Bottomless)
  if(S.heroPose){pose='raise';o={staffA:S.heroPose.staffA,rot:S.heroPose.lean||0,breath:true}}
  if(S.mode==='dead'){pose='chute';o={k:1};ox=0}
  const x=HX+ox,y=GY;
  if(S.ghost){for(let i=1;i<4;i++){ctx.globalAlpha=.2/i;heroShape(x-i*34,y,pose,o,0,true)}ctx.globalAlpha=1}
  // afterimages (dodge)
  if(ph===2&&gt-S.dodgeT<.3){ctx.save();ctx.globalAlpha=.25;ctx.translate(24,0);heroShape(x,y,pose,o,0,true);ctx.restore()}   // same x as the hero: his cloth keeps one single memory
  {const h=Math.max(0,-(S.heroDY||0)),q=1-Math.min(1,h/300);ell(x+(pose==='dodgeSide'?LB.WATCHER_POSES.dodgeSide(o.k).dx:0),y+2+h,12+18*q,3+3*q,`rgba(0,0,0,${.45*q*q})`)}   // the shadow stays on the floor while he falls
  heroShape(x,y,pose,o,tint);
  // the shield of the block (phase II, and the tap of phase III), as in Ember Bridge: it lasts as long as the action
  if(ph===1&&!S.tenir&&p.s==='act'&&play||tap3)LB.drawBlock(ctx,x,y,p.t,PT().act);
  // hold: the blue dome, only while the gesture is held (domeAlpha: fade-in; a tap shows the block above, not the dome), thin outline, light fill, the Watcher stays visible
  const da=Math.max(domeAlpha(),play?SUR.reste():0);   // held to the end: the dome fades under what still flows over it
  if(da>0)LB.drawDome(ctx,x,y,{a:da,warn:domeWarn(),t:gt});   // drawn in shared/js/20-watcher.js (same dome in the Tutorial tab)
  if(!S.cine||DEC.RECIFS.passe())SUR.avant();   // the light that flows over the dome
  // the written instruction (LB.consigne): while the first wave waits; in Hard nothing waits, it shows before each held blow until the first success
  if(play&&!S.d.trial&&(S.learn&&(S.learn.th||S.learn.suite&&!S.learn.suite.done)||vdk()==='hard'&&LB.consigne.neuf('hold')&&S.threats.some(o=>o.hold&&!o.done&&o.real!==false&&gt>o.ta-LB.CONSIGNE_T.avant)))LB.consigne('hold');
  // the shadow of the dome, dashed (LB.drawDomeHint): shown in play while the first wave waits for the hold (TENIR.lecon), until the Watcher holds
  if(play&&S.learn&&S.learn.th&&!S.holding)LB.drawDomeHint(ctx,HX,y,gt);
  // the dome bursts (released too early, too late, fatigue): shared shards (LB.domeCrush), from where the spell weighed on it, in its own colour
  if(play&&S.domeBurst!=null&&gt-S.domeBurst<LB.DOME_CRUSH)LB.domeCrush(ctx,x,y,LB.DOME_FX.r,(gt-S.domeBurst)/LB.DOME_CRUSH,S.brise&&S.brise.t>=S.domeBurst-.1?{ca:-S.brise.h,bleu:S.brise.bleu}:null);
  // recovery bar under the Watcher: a help cue, only with the Help box ticked (the lantern turns red for a refused press)
  if(play&&!S.cine&&LB.help.on())LB.drawRecoveryBar(ctx,x,y,S.pl);
}
/* the Watcher at (x, y) = his feet, in a pose of LB.WATCHER_POSES (o: its options, see shared/js/20-watcher.js); tint = red flash
   of a hit (0..1); ghost = an afterimage (the lantern's position is not kept). The lantern: red for a refused press, amber while
   recovering (play only), dimmed by S.lampDim (end of phase I); its centre is kept in S.orbX, S.orbY (start of the counters). */
function heroShape(x,y,pose,o,tint,ghost){
  const P=LB.WATCHER_POSES[pose](o.k==null?1:o.k,o,rt),lit=P.lit||(o.staffA!=null&&o.staffA<-1.42-.135);
  const opt=Object.assign({lamp:1-(S.lampDim||0),breath:pose==='idle',lanternCol:LB.watcherLanternCol(S.mode==='play'?S.pl:null,lit)},o);
  if(S.heroAnim)opt.anim=S.heroAnim;   // curves of a cinematic (fall and landing of phase II)
  if(S.pulse>0&&!ghost)opt.glow=PULSE_FX.base+(PULSE_FX.peak-PULSE_FX.base)*S.pulse;   // entry of phase III: the lantern pulses with the press
  const L=LB.drawWatcher(ctx,x,y,pose,rt,opt);
  if(!ghost){S.orbX=L.lx;S.orbY=L.ly}
  if(tint>0){ctx.save();ctx.globalAlpha=tint*.5;ctx.fillStyle='#ff4a3a';ctx.beginPath();ctx.ellipse(x,y-60,32,66,0,0,Math.PI*2);ctx.fill();ctx.restore()}
}
