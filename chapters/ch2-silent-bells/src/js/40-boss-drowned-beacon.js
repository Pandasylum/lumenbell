/* ---------- boss 3: the Drowned Beacon ---------- */
/* readability pass of 6 Nov 2026 (docs/decisions/2026-11-06-ch2-lisibilite-voix-ancien-phare.md). Grammar: TAP = ordinary block (a single strike: bolt, spike,
   stone, ring; tell = a dot or a circle); HOLD = bubble (sweeps, cones, waves, bell; tell = a band with its direction). Seconds, no speed multiplier.
   ALL PROVISIONAL, to tune by eye. Part 1 = form I, Part 2 = form II (the beam is played twice there).
   bolt    crackling round the lamp for `tell` s, then `fly`; one lamp at a time (left, right, left...), `gap` s between two starts;
   beam    lamp dark `dark` s, then it lights up slightly for `cone` s (no dotted cone), sweep `D` s (hold), `after` later;
   chunk   dust `dust` s, then the stone flies `fly` s; salvo of 2-3 stones, `gap` between two impacts;
   spike   (reworked: the swirl was unreadable) corals shoot out of the ground one after the other from the tower to the Watcher's feet (`corals` of them, the front advances in `tell` s), the spike bursts out where the front arrives; one wave per spike, 3 spikes at seq s from the first ("tap... tap-tap");
   night   rage 1: lamps out, each lights `lit` s before it fires, n bolts `gap` apart;
   morse   rage 2 (Hard): long (a short beam, hold) - short - short (a bolt, tap), reps times, `gap` between signals;
   cross   Part 2 beam, two sweeps, `dark` s of black between them;  anchor  sweep (hold), `rel` s to release, the chain rings as the anchor lifts (`lift` s), then the blow (tap);
   bell    shadow growing `tl` s, then `blows` blows `step` apart (hold, `span` s) each with a ring;  shard  glow in the cracks `glow` s, blast `blast` s (hold);
   sonic   4-6 waves, the first `first` s after the start, the delay shrinking x`shrink`, each flies `fly` s (tap each);
   rain    rage 1 Part 2: n small bells thrown from the Phare every pattern[i] s (tap), each returns to him after the impact and is thrown again;  glas  rage 3: n knells, the gap grows x`k`, then the last one is held (implode) and the end animation follows;
   direct  the last counter of Part 2 kills at once (no riposte shot before)
   dazzle  final rage of Part 1 (code name, never shown): n sweeps (hold) that the Watcher absorbs; the last counter sends the light back at the central
           lighthouse, which breaks (the usual KO, then the transition to Part 2: phaseCleared) */
/* learning the hold (decision of 8 Nov 2026, exception to the rule "no timing outside the tables"; nothing else is touched): in the levels of `on`, the FIRST beam of
   the fight stops `lead` s before it reaches the Watcher and moves on only once the dome is fully shown (held); it then glides over the dome without damage.
   Safety: after `timeout` s without a hold it passes without damage and is launched again `retries` time(s), `retryGap` s after it (then no more waiting). Hard: unchanged. */
const BEACON_LEARN={on:{easy:true,normal:true,hard:false},lead:.1,timeout:7,retries:1,retryGap:1.2};
/* gauge of the action button in phase III (drawn in code by wardRing, inside the button): `w` px frame of colour `col` at `base` opacity (the hold is available), bar that loads with the dome at `fill` opacity, `pulseMin` lowest opacity of the pulse while the first beam waits */
const WARD_RING={w:2,col:'120,200,255',base:.45,fill:.38,pulseMin:.35};
const BEACON_FX={
  bolt:{tell:.8,fly:.15,gap:1.0},
  beam:{dark:.3,cone:.7,D:1.2,after:.35},
  chunk:{dust:.7,fly:.6,gap:1.05},   // salvo per difficulty: PHARE_DIFF
  spike:{tell:.8,after:1.0,corals:9},   // seq (the spikes after the first) per difficulty: PHARE_DIFF
  /* night (refonte 1 Dec 2026): dive = s of the plunge before the first lamp prowls, calm = s after the last bolt, sweep = the beam skimming the water (hold), wall = the wall of water (hold,
     crossing like the wave: ts before it leaves, D to cross); rise = s the tower takes to come back up (drawing). n bolts and `lit` per difficulty: PHARE_DIFF */
  night:{gap:1.0,dive:1.1,calm:.3,rise:.6,sweep:{dark:.2,cone:.5,D:1.2,after:.25},wall:{ts:.7,D:1.4,after:.4}},
  morse:{long:{dark:.2,cone:.4,D:.9,after:.15},seq:['L','c','c'],reps:1,gap:.15,fall:.35},   // fall: the columns of water stay up and fall together `fall` s after the last signal (drawing)
  cross:{},   // dark between the two sweeps per difficulty: PHARE_DIFF
  anchor:{rel:.4,lift:.8},
  bell:{tl:.75,ta:1.3,step:.28,tail:.1,after:.6},   // blows and span (= (blows-1) x step + tail) per difficulty: PHARE_DIFF
  shard:{glow:1.2,blast:.6},
  sonic:{first:.8,d0:.5,fly:.7},   // n and shrink per difficulty: PHARE_DIFF
  rain:{pattern:[.55,.55,.3,.8,.55,.45],fall:.7,back:.55},   // rage 1 Part 2: n small bells per difficulty (PHARE_DIFF.rain); `back` = s of the return flight to the Phare (visual only)
  glas:{g0:.6,k:1.16,pre:.7,fall:.5},
  /* rages of Part 2 (refonte 1 Dec 2026): gulf = rage 1, the Gulf: `open` s (x tell) of the mouth opening, then the pull held `hold` s (real s, a hold length), the mouth snaps at its end;
     the 3 bells spat back: spit[i] = s from the previous one (from the snap for the first), each `climb` s in her body then `fly` s of flight (tap); next attack `after` later.
     wheel = rage 2 (Hard), after the round of bells (rain above): `form` s (x tell) for the round to close into a wheel, then it rolls onto the Watcher, held `hold` s */
  gulf:{open:1.4,hold:1.2,spit:[1.5,1.5,1.8],climb:.6,fly:.6,after:.6},
  wheel:{form:1.0,hold:.9,after:.5},   // n knells per difficulty: PHARE_DIFF
  dazzle:{n:3,dark:.3,cone:.5,D:1.1,after:.2,giant:{rise:1.0,hold:1.0,after:.3}},   // giant: he rises (`rise` s, x tell), then the giant beam held `hold` s (real s, not x f: it is a hold length)
  sig:{at:.6},   // Hard, Part 2: a bolt lands `at` s after the end of the first sweep of a crossing (release, tap, hold again)
  direct:true};
/* riposte of phase III, visual only (rule unchanged: clean series, riposte, boss -1 HP). Yellow-white of the lantern. One drawing per spell
   (C3 below, window win[spell] = [from, to] of the riposte progress k); the spells without one keep the generic streak (tap) or wave (hold). */
const COUNTER3={col:'255,246,204',tap:[.2,.45],hold:[.2,.75],
  sp:{bolt:'tap',beam:'tap',chunk:'tap',whip:'tap',spike:'tap',ring:'tap',rain:'tap',anchor:'tap',kwave:'hold',cross:'hold',bell:'hold',shard:'hold',sonic:'hold',glas:'hold',tide:'hold',dazzle:'hold'},
  win:{bolt:[.2,.55],beam:[.2,.5],chunk:[.2,.7],spike:[.2,.7],anchor:[.2,.8],bell:[.2,.75],shard:[.2,.6],sonic:[.2,.75],dazzle:[.06,.3]},
  lampOut:1};   // s the lamp that fired a countered bolt stays out
/* guard of phase III, visual only (decision of 6 Nov 2026, to tune by eye). TAP = an arc of light in front of the Watcher, turned towards the
   threat, `arc.dur` s, sparks at the point of impact, no bubble. HOLD = the blue dome, only while the gesture is held: it appears after `dome.delay` s
   (so that a tap never shows it), fades in over `dome.fade` s, thin outline, `dome.fill` of opacity inside, gone at once on release. */
/* DIFFICULTY of the Lighthouse, phase III (decision of 6 Nov 2026, section D; easy / normal / hard, vdk()). No speed multiplier: the rhythm between hits stays Normal's
   in real seconds. rain = small bells of the rage 1 of Part 2 (one less in Normal and Hard); tell = x on the warning time of each spell (bolt, beam dark + cone, dust, spike front, anchor and crossing sweeps, bell shadow, shard glow, wave and knell
   flights...; `night.lit` and the Morse have their own); holdTol = s of grace after a beam has passed
   for a late release (see stops); tapInBubble = a tap threat landing while the bubble is held is stopped (Easy only; Normal and Hard: not stopped).
   Elements: night = bolts of the Night of the Lighthouse and the lamp's lighting before the shot; crossDark = black between the two sweeps; salvo = stones; spike = start of each spike
   in the series (s from the first; Hard: a fourth, off the beat); blows = knells of the held bell; sonic = waves (n, shrink 1 = constant pace); glas = knells; sig = Hard signature.
   Fatigue of the hold (FATIGUE below): max = longest hold a spell of the level asks for (holdNeed) + margin; rest = s without guard once the dome bursts. */
/* ring = rings of the tower thrown in Part 2 [before, after the first rage]; storm = rings fired by the side lanterns in the bell storm (Part 2): number of elements only, the rhythm stays Normal's (decision of 1 Dec 2026: Easy 3 and 3, too many before) */
const PHARE_DIFF={
  easy:{ring:[3,3],storm:3,rain:6,tell:1.5,holdTol:.2,tapInBubble:true,night:{n:3,lit:.5},crossDark:.6,salvo:[2,2],spike:[0,1.05],blows:2,sonic:{n:[3,4],shrink:1},glas:5,sig:false,margin:1.5,rest:.6},
  normal:{ring:[3,5],storm:5,rain:5,tell:1,holdTol:0,tapInBubble:false,night:{n:4,lit:.3},crossDark:.4,salvo:[2,3],spike:[0,1.05,1.45],blows:3,sonic:{n:[4,5],shrink:.88},glas:6,sig:false,margin:.8,rest:.9},
  hard:{ring:[3,5],storm:5,rain:5,tell:.7,holdTol:0,tapInBubble:false,night:{n:5,lit:.2},crossDark:.25,salvo:[3,4],spike:[0,1.05,1.45,2.0],blows:4,sonic:{n:[5,6],shrink:.88},glas:7,sig:true,margin:.3,rest:1.2}};
/* COMBOS of the Phare (decision of 17 Nov 2026, docs/decisions/2026-11-17-phare-c2-equilibrage.md): size of the series of spells (one counter each) per difficulty, part (1 = form I, 2 = form II)
   and stage (0 before the first rage, 1 after). Each entry lists the sizes the draw picks from at random, all equiprobable: [1,2] = a single spell or a combo of 2, one time in two;
   [2,3] = always a combo, 2 or 3 spells, heads or tails. Easy: no combo. No speed multiplier: the rhythm inside a spell and between spells stays Normal's. */
const PHARE_COMBO={easy:[[[1],[1]],[[1],[1]]],normal:[[[1],[1,2]],[[2],[2,3]]],hard:[[[2],[2]],[[2,3],[3]]]};
const comboSize=(part,stage)=>pick(PHARE_COMBO[vdk()][part-1][stage]);
// a series of n different spells of the pool, one after the other (the pool is kept as is)
const comboOf=(pool,n)=>pool.map(fn=>[Math.random(),fn]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1]);
/* fatigue of the hold: the count starts again when the gesture has been released for more than `reset` s; the dome warns at `warn` of the max (trembles, amber outline) */
const FATIGUE={reset:.15,warn:.75,amber:LB.DOME_FX.amber};
const PD=()=>PHARE_DIFF[vdk()];
const bellSpan=Z=>(Z.blows-1)*BEACON_FX.bell.step+BEACON_FX.bell.tail;
/* longest hold a spell of the level asks for (s the guard must cover: tb - ta of its hold threats): beams (176 px of reef round the Watcher over the sweep), bell, shard, knell, tower waves */
function holdNeed(dk){const B=BEACON_FX,Z=PHARE_DIFF[dk],w=D=>D*176/1000;
  return Math.max(w(B.beam.D),w(B.dazzle.D),B.dazzle.giant.hold,w(B.night.sweep.D),B.gulf.hold,B.wheel.hold,w(B.night.wall.D),w(B.morse.long.D),w(SP.kwave.D),1.25*160/1080,1.25*160/1000,1.5*160/1000,bellSpan(Z),B.shard.blast,SP.storm.trapTb-SP.storm.trapTa,.6)}
const fatMax=dk=>holdNeed(dk)+PHARE_DIFF[dk].margin;
const GUARD_FX={arc:{dur:.2,r:78,span:.55,w:7,sparks:10},dome:LB.DOME_FX};
/* the shadow of the dome: drawn (dashed outline, `fill` of opacity) while the first beam waits for the hold (BEACON_LEARN, Easy and Normal); nothing after it */
const GHOST_DOME={r:LB.DOME_FX.r,lineA:.8,fill:.07,dash:[10,8]};
/* the pulse of the Watcher's lantern in the entry cinematic of phase III (CINE_P3.guard): the halo swells `freq` times a second between `base` and `peak` */
const PULSE_FX={freq:2.4,base:.25,peak:.95};
const LX=760,LY=GY-333;
function beaconState(){let charge=0,dim=0;for(const th of S.threats){if(th.k==='beam'&&gt>=th.t0&&gt<=th.ts+th.D)charge=Math.max(charge,gt<th.ts?(gt-th.t0)/(th.ts-th.t0):1);if((th.k==='bolt'||th.k==='spike')&&gt>=th.t0&&gt<=th.ti)charge=Math.max(charge,.5*(gt-th.t0)/(th.ti-th.t0))}
  if(S.cnt&&S.cnt.k===3)dim=1;return{charge,dim}}
const RIBS=(()=>{const R=mulberry(51);return[...Array(7)].map((_,i)=>({x:600+i*48+R()*10,h:40+R()*50,l:R()>.5?1:-1}))})();
/* ---- the King's body parts, drawn in local coordinates (the same drawings in the King and in the tower) ---- */
/* a bell of the torso, mouth at y = 0, crown at -h: verdigris bronze, rust, barnacles */
function bellBody(hw,h,seed){
  ctx.fillStyle=bronze(-hw,hw);ctx.beginPath();ctx.moveTo(-hw,0);ctx.quadraticCurveTo(-hw*.68,-h*.45,-hw*.6,-h);ctx.quadraticCurveTo(0,-h*1.28,hw*.6,-h);ctx.quadraticCurveTo(hw*.68,-h*.45,hw,0);ctx.closePath();ctx.fill();
  ctx.save();ctx.clip();const R=mulberry(seed);
  for(let i=0;i<6;i++){const x=(R()-.5)*hw*1.5,w=2+R()*5,y0=-h*(.5+R()*.6);const g=ctx.createLinearGradient(0,y0,0,0);g.addColorStop(0,'rgba(110,210,185,.32)');g.addColorStop(1,'rgba(110,210,185,0)');ctx.fillStyle=g;ctx.fillRect(x,y0,w,-y0)}
  for(let i=0;i<7;i++)ell((R()-.5)*hw*1.3,-R()*h*.9,5+R()*12,3+R()*6,'rgba(128,54,22,.55)');
  ctx.strokeStyle='rgba(8,14,10,.7)';ctx.lineWidth=2;for(const o of[.55,.68]){ctx.beginPath();ctx.moveTo(-hw*.66,-h*o);ctx.quadraticCurveTo(0,-h*o-8,hw*.66,-h*o);ctx.stroke()}
  ctx.restore();
  ctx.fillStyle='#0b1412';ctx.beginPath();ctx.moveTo(-hw-3,-9);jag(-hw-3,hw+3,2,Math.max(6,Math.round(hw/6)),6,mulberry(seed+1));ctx.lineTo(hw+3,-9);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(170,230,210,.14)';ctx.fillRect(-hw+4,-11,hw*2-8,2)}
function pTb0(){bellBody(104,54,3)}
function pTb1(heat){bellBody(88,50,8);
  // heart cage: lantern glow -> cyan parasite -> cold
  const hy=-26;ctx.fillStyle='#050807';ctx.beginPath();ctx.moveTo(-28,hy-30);jag(-28,30,hy-34,7,-8,mulberry(4));ctx.lineTo(34,hy+8);jag(34,-32,hy+26,8,8,mulberry(6));ctx.closePath();ctx.fill();
  if(heat>=0&&heat<1)glow(0,hy,46,'rgba(220,150,80,.95)',1-heat);
  if(heat>0)glow(0,hy,50,'rgba(90,220,255,.95)',heat*.6);
  ctx.strokeStyle='#0a110d';ctx.lineWidth=6;for(const x of[-16,0,16]){ctx.beginPath();ctx.moveTo(x,hy-32);ctx.lineTo(x,hy+26);ctx.stroke()}}
function pTb2(){bellBody(72,48,13)}
function pRing(){ctx.fillStyle=bronze(-23,23);rrect(-23,-13,46,26,5);ctx.fill();ctx.fillStyle='#0d1712';ctx.fillRect(-23,9,46,4);ctx.fillStyle='rgba(170,230,210,.18)';ctx.fillRect(-21,-11,42,2);ell(-8,-2,4,3,'rgba(128,54,22,.5)')}
function pSmallBell(){ctx.fillStyle=bronze(-34,34);ctx.beginPath();ctx.moveTo(-34,0);ctx.quadraticCurveTo(-30,-46,0,-50);ctx.quadraticCurveTo(30,-46,34,0);ctx.closePath();ctx.fill();ctx.fillStyle='#0d1712';ctx.fillRect(-36,-4,72,6);
  ell(-12,-24,6,9,'rgba(128,54,22,.5)');ctx.strokeStyle='rgba(110,210,185,.3)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(10,-42);ctx.lineTo(12,-8);ctx.stroke()}
/* the Lighthouse's bell (the King's head): angular signs round the waist, written once in RUNES and reused;
   o.word: the word engraved in clear in the middle (Crown; only in the close-up of the outro), o.crack: cracked (true, or 0..1 while the crack is being born) */
const RUNES=[[[0,0],[3,-8],[6,0]],[[0,-8],[0,0],[5,-4]],[[0,0],[5,-8],[5,0],[0,-8]],[[0,-8],[5,-8],[2,0]],[[0,-4],[3,-8],[6,-4],[3,0],[0,-4]],[[0,0],[0,-8],[5,-8],[5,-3]],[[0,-8],[6,0],[6,-8]],[[1,0],[5,-8],[1,-6],[6,-2]]];
function runes(x0,y,n,sc,seed){const R=mulberry(seed);ctx.lineCap='round';ctx.lineJoin='round';
  for(let i=0;i<n;i++){const g=RUNES[Math.floor(R()*RUNES.length)];ctx.beginPath();g.forEach((p,j)=>{const x=x0+i*9*sc+p[0]*sc,yy=y+p[1]*sc;j?ctx.lineTo(x,yy):ctx.moveTo(x,yy)});ctx.stroke()}}
function pHead(heat,o){o=o||{};ctx.strokeStyle='#1c2b24';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,-58,10,Math.PI,0);ctx.stroke();
  ctx.fillStyle=bronze(-38,38);ctx.beginPath();ctx.moveTo(-38,0);ctx.quadraticCurveTo(-34,-40,-15,-52);ctx.quadraticCurveTo(0,-60,15,-52);ctx.quadraticCurveTo(34,-40,38,0);ctx.closePath();ctx.fill();
  ctx.fillStyle='#0d1712';ctx.fillRect(-40,-4,80,7);
  ctx.save();ctx.strokeStyle='rgba(6,12,10,.85)';ctx.lineWidth=1.3;runes(-31,-8,7,1,7);ctx.strokeStyle='rgba(170,230,210,.22)';ctx.lineWidth=.8;runes(-30.5,-8.6,7,1,7);ctx.restore();
  if(o.word){const w=o.word.toUpperCase();ctx.save();ctx.textAlign='center';ctx.font='700 9px '+LB.FONT.body;{const m=ctx.measureText(w).width;if(m>50)ctx.font=`700 ${Math.floor(9*50/m)}px ${LB.FONT.body}`}
    ctx.fillStyle='rgba(170,230,210,.35)';ctx.fillText(w,.6,-27.4);ctx.fillStyle='rgba(6,12,10,.9)';ctx.fillText(w,0,-28);ctx.restore()}
  if(o.crack){const k=o.crack===true?1:clamp(o.crack,0,1);
    if(k>0){ctx.strokeStyle='#050a08';ctx.lineWidth=2.2;crackLine(CRACK,k);ctx.strokeStyle='rgba(170,230,210,.3)';ctx.lineWidth=.8;crackLine(CRACK_GLINT,k)}}}
/* the crack of the head bell, drawn up to the fraction k of its length (it is born little by little at the Remanence) */
const CRACK=[[4,-55],[10,-46],[22,-39],[28,-25],[25,-13],[31,-2]],CRACK_GLINT=[[5.5,-54],[11.5,-45],[23.5,-38]];
function crackLine(pts,k){let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
  let rest=L*k;ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);
  for(let i=1;i<pts.length&&rest>0;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]),f=Math.min(1,rest/d);
    ctx.lineTo(lerp(pts[i-1][0],pts[i][0],f),lerp(pts[i-1][1],pts[i][1],f));rest-=d}
  ctx.stroke()}
function pSeg(){seg(-24,0,24,0,20)}
function pFist(){fist(0,0)}
/* the harpoon in the King's left hand: origin at the grip, tip pointing down (+y) */
function pHarp(){harpoon(0,72,Math.PI/2,112)}
const PDRAW={tb0:pTb0,tb1:pTb1,tb2:pTb2,ring:pRing,sbell:pSmallBell,head:pHead,seg:pSeg,fist:pFist,harp:pHarp};
/* the tower's lights (decision of Kevin, 3 November 2026): the Elder's two shoulder bells, carried to the summit, are the
   lighthouse's lamps; there is no other lantern. When the tower works they turn round it under the jellyfish and the light
   follows them. Correction of Kevin (3 November 2026): in form I they orbit only during the beam attack, the bell that
   casts the beam aimed at it, then ease back to their post; in form II they stay at their post and only their mouth pivots
   with the beam. SPIN: rendering only (rx/ry = orbit radii, y = drop below the jellyfish, d = depth scale, span = px of reef
   per unit of aim, pre = ease-in before a cinematic sweep, back = s of the easy return to the post, align = share of the
   tell over which the casting bell's mouth turns onto the beam).
   lampPoses keeps its old contract (index 0 = left, 1 = right at rest, point = middle of the mouth, s = side) so the beams,
   bolts and form II keep reading the bells from it */
const SPIN={rx:70,ry:12,y:24,d:.14,span:500,pre:.5,back:.8,align:.35};
const TAU=Math.PI*2;
/* orbit angle that aims the casting bell at the reef point bx (dir < 0: right bell, sweeping leftwards; dir > 0: left bell),
   the bell passing in front of the tower */
function aimA(dir,bx){const c=clamp((bx-LX)/SPIN.span,-1,1);return dir<0?Math.acos(c):-Math.acos(-c)}
/* one sweep: pre 0..1 (the tell), s 0..1 (the sweep, same bx as drawBeacon), post 0..1 (easy return to the post) */
function sweepA(dir,pre,s,post){const b0=dir<0?940:-60,b1=dir<0?-60:940;
  if(post>0){const Ae=aimA(dir,b1);return lerp(Ae,Math.round(Ae/TAU)*TAU,eio(clamp(post,0,1)))}
  if(s>0)return aimA(dir,lerp(b0,b1,s));
  return aimA(dir,b0)*eio(clamp(pre,0,1))}
/* the sweep being cast this frame, worked out afresh at each call (so the bells, the beam, its glow and the cone read the same
   angle and point in the same frame, whatever the drawing order): i = casting bell (0 left, 1 right), A = orbit angle,
   bx = reef point the beam aims at, w = 0..1 how far the casting bell's mouth is turned onto the beam (eased in over
   SPIN.align of the tell, out over the return). Reads the beam threats only, never writes them; spinMem keeps the end of
   the last sweep for the return; spinCine = a sweep played by a cinematic (drawBoss3(cine)), valid for its frame only */
let spinMem=null,spinCine=null;
function castOf(dir,pre,s,post){pre=clamp(pre,0,1);s=clamp(s,0,1);post=clamp(post,0,1);const b0=dir<0?940:-60,b1=dir<0?-60:940;
  return{i:dir<0?1:0,A:sweepA(dir,pre,s,post),bx:post>0?b1:s>0?lerp(b0,b1,s):b0,w:post>0?1-eio(post):s>0?1:eio(clamp(pre/SPIN.align,0,1))}}
function castNow(){
  if(spinCine&&spinCine.g===gt)return castOf(spinCine.dir,spinCine.pre,spinCine.s,spinCine.post);
  let C=null;
  for(const th of S.threats){if(th.k!=='beam'||gt<th.t0)continue;const e=th.ts+th.D;if(gt>e+SPIN.back)continue;spinMem={dir:th.dir,e};
    C=castOf(th.dir,gt<th.ts?(gt-th.t0)/(th.ts-th.t0):1,gt<th.ts?0:(gt-th.ts)/th.D,gt>e?(gt-e)/SPIN.back:0)}
  if(!C&&spinMem&&gt>=spinMem.e&&gt<spinMem.e+SPIN.back)C=castOf(spinMem.dir,1,1,(gt-spinMem.e)/SPIN.back);
  return C}
/* mouth angle (rotation of the bell, mouth at local +y) that points from (x, y) at the reef point bx */
const aimR=(x,y,bx)=>Math.atan2(-(bx-x),GY-y);
/* poses of the two bells. At the tower top (jx, jy = LX, LY, no spread) they follow the sweep: the casting bell's mouth
   turns onto the beam (r), m = unit direction of its mouth, cast = this bell casts now (w = how much) */
function lampPoses(jx,jy,k,spread){const sp=spread||0,kk=k||1,top=jx===LX&&jy===LY&&!sp,C=top?castNow():null,A=C?C.A:0;
  return[0,1].map(i=>{const a=A+(i?0:Math.PI),c=Math.cos(a),z=Math.sin(a),s=i?1:-1;
    const x=jx+c*SPIN.rx*kk+s*95*sp,y=jy+(SPIN.y+z*SPIN.ry)*kk-30*sp,r0=-c*Math.PI/2+s*.6*sp;
    const cast=!!C&&C.i===i,w=cast?C.w:0,r=cast?lerp(r0,aimR(x,y,C.bx),w):r0;
    return{x,y,r,s,c,z,sc:1+z*SPIN.d,m:{x:-Math.sin(r),y:Math.cos(r)},cast,w}})}
/* the bells are TOWER pieces (sbell): the old side-lantern hooks stay as no-ops for the callers of form II and the stills */
const LAMP_FLOOR=[],LAMP_REST=[{x:LX-380,y:GY-34,r:Math.PI/2},{x:LX+185,y:GY-34,r:-Math.PI/2}];
function drawLamps(){}
function lamps(){}
/* the turning bells at the summit, back half (z < 0) or front half; a soft cone leaves each mouth and turns with it */
function spinBells(front,on,charge){const Q=lampPoses(LX,LY,1);
  for(const q of Q){if((q.z>=0)!==front)continue;const dx=q.m.x,dy=q.m.y,L=150+charge*60,a=(.1+.18*charge)*on*(.55+.45*Math.abs(q.c));
    if(a>0){ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(q.x,q.y,q.x+dx*L,q.y+dy*L);g.addColorStop(0,`rgba(220,252,255,${a})`);g.addColorStop(1,'rgba(110,230,255,0)');
      ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(q.x-dy*8,q.y+dx*8);ctx.lineTo(q.x+dx*L-dy*34,q.y+dy*L+dx*34);ctx.lineTo(q.x+dx*L+dy*34,q.y+dy*L-dx*34);ctx.lineTo(q.x+dy*8,q.y-dx*8);ctx.closePath();ctx.fill();ctx.restore()}
    ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r);ctx.scale(q.sc,q.sc);if(q.z<0)ctx.globalAlpha*=.8+.2*(1+q.z);PDRAW.sbell();ctx.restore();
    glow(q.x,q.y,26,'rgba(200,250,255,.9)',(.25+.5*charge)*on)}}
/* pieces that stay on the reef when the tower bursts (the three torso bells, the right fist, the planted harpoon) */
const FIXED=k=>k==='fist'||k==='harp'||k.startsWith('tb');
/* start pose = standing King (centered on LX); end pose = the tower, from the reef up:
   torso bell, two leg rings, torso bell, two rings, torso bell, two rings, the head bell upside down (the lantern);
   shoulder bells = the lamps at the summit (see SPIN), arm segments = flying buttresses, anchor planted at the foot, chains = moorings to the reef */
const TOWER=(()=>{const X=LX,ty=GY-224,P=[];
  const ringS=[];for(let kk=0;kk<3;kk++)for(const sx of[-1,1])ringS.push({x:X+sx*38,y:GY-91+kk*30,r:0});
  const RE=[GY-66,GY-90,GY-165,GY-189,GY-262,GY-286],RT=[3.9,4.12,4.62,4.84,5.32,5.54];let ri=0;
  const ring=()=>{const i=ri++;P.push({k:'ring',s:ringS[i],e:{x:X,y:RE[i],r:0},t:RT[i],lift:90})};
  P.push({k:'tb0',s:{x:X,y:GY-98,r:0},e:{x:X,y:GY,r:0},t:3.4,lift:20});ring();ring();
  P.push({k:'tb1',s:{x:X,y:GY-140,r:0},e:{x:X,y:GY-103,r:0},t:4.4,lift:40});ring();ring();
  P.push({k:'tb2',s:{x:X,y:GY-180,r:0},e:{x:X,y:GY-202,r:0},t:5.1,lift:50});ring();ring();
  for(const s of[-1,1])P.push({k:'sbell',s:{x:X+s*80,y:ty+40,r:0},e:{x:LX+s*SPIN.rx,y:LY+SPIN.y,r:-s*Math.PI/2},t:5.8+(s>0?.15:0),lift:70});
  const st=[[86,ty+43,1.62,s=>({x:X+s*66,y:GY-150,r:s*1.05})],[82,ty+84,1.62,s=>({x:X+s*92,y:GY-58,r:s*1.2})]];
  for(const s of[-1,1])st.forEach((a,j)=>P.push({k:'seg',s:{x:X+s*(s>0?a[0]:a[0]+6),y:a[1],r:a[2]},e:a[3](s),t:6+j*.2+(s>0?.1:0),lift:60}));
  P.push({k:'head',s:{x:X-6,y:ty+6,r:-.2},e:{x:X,y:GY-359,r:Math.PI},t:6.6,d:1.1,lift:110});
  P.push({k:'fist',s:{x:X+76,y:ty+104,r:0},e:{x:945,y:GY+2,r:0},t:3.6,lift:120});
  P.push({k:'harp',s:{x:X-98,y:GY-118,r:.98},e:{x:590,y:GY-62,r:0},t:3.7,lift:120});
  return P})();
const ANCH={s:{x:LX+53,y:GY-224-56,a:2.11},e:{x:LX+118,y:GY-150,a:1.78},t:6.9,d:.8};
const HEART={x:LX,y:GY-160};
function piecePose(p,t){
  if(t==null)return{...p.e,f:1};
  const d=p.d||.9,e=eio(clamp((t-p.t)/d,0,1));
  const ex=t>2?eout(clamp((t-2)/.5,0,1)):0;
  const dx=p.s.x-HEART.x,dy=p.s.y-HEART.y,l=Math.hypot(dx,dy)||1;
  const wob=t>2.5&&e<1?Math.sin(t*5+p.s.x)*3:0;
  const sx=p.s.x+dx/l*30*ex+wob,sy=p.s.y+dy/l*30*ex+wob*.6-(t>2.5?Math.min(1,(t-2.5)/.8)*14:0);
  return{x:lerp(sx,p.e.x,e),y:lerp(sy,p.e.y,e)-Math.sin(Math.PI*e)*p.lift,r:lerp(p.s.r,p.e.r,e),f:e};
}
function drawPieces(t,heat,noS){
  const out=[];
  for(const p of TOWER){let q=piecePose(p,t);
    // the standing tower draws its bells where the light leaves from (lampPoses), not at a fixed pose
    if(t==null&&p.k==='sbell'){const l=lampPoses(LX,LY,1)[p.e.x<LX?0:1];q={x:l.x,y:l.y,r:l.r,f:1,sc:l.sc}}
    out.push(q);if(t==null&&S.hide&&S.hide.has(p))continue;if(noS&&p.k==='sbell')continue;ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r);if(q.sc)ctx.scale(q.sc,q.sc);PDRAW[p.k](heat);ctx.restore()}
  return out;
}
function anchorPose(t){if(t==null)return{...ANCH.e,f:1};const e=eio(clamp((t-ANCH.t)/ANCH.d,0,1));const ex=t>2?eout(clamp((t-2)/.5,0,1))*20:0;
  return{x:lerp(ANCH.s.x+ex,ANCH.e.x,e),y:lerp(ANCH.s.y-ex,ANCH.e.y,e)-Math.sin(Math.PI*e)*120,a:lerp(ANCH.s.a,ANCH.e.a+(e<1?-Math.PI*2*0:0),e),f:e}}
function drawAnchorAt(q){ctx.save();if(q.f>.8){ctx.beginPath();ctx.rect(0,0,W,GY+6);ctx.clip()}drawAnchor(q.x,q.y,Math.cos(q.a),Math.sin(q.a),0);ctx.restore()}
function tentacle(x0,y0,x1,y1,k,on,wd){const mx=(x0+x1)/2+Math.sin(rt*2+k)*30,my=(y0+y1)/2+Math.cos(rt*1.7+k)*20;
  ctx.strokeStyle='rgba(4,20,26,.85)';ctx.lineWidth=(wd||3)+3;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(mx,my,x1,y1);ctx.stroke();
  ctx.strokeStyle=`rgba(111,232,255,${.55*on+.15})`;ctx.lineWidth=wd||3;ctx.stroke();
  for(let d=1;d<5;d++){const t=d/5,mt=1-t;ell(mt*mt*x0+2*mt*t*mx+t*t*x1,mt*mt*y0+2*mt*t*my+t*t*y1,1.6,1.6,`rgba(200,255,255,${.5*on})`)}}
function bindings(on,amt){
  // loops of tentacle wrapping the column at each joint
  ctx.save();ctx.lineCap='round';
  const ys=[GY-78,GY-177,GY-274,GY-340];
  ys.forEach((y,i)=>{if(amt<=i/ys.length)return;const w=i<3?27:40;
    ctx.strokeStyle='rgba(4,20,26,.85)';ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(LX,y,w,6,0,0,Math.PI);ctx.stroke();
    ctx.strokeStyle=`rgba(111,232,255,${.6*on+.15})`;ctx.lineWidth=2.6;ctx.stroke()});
  // long tentacles running from the lantern down the tower into the ice
  for(let k=0;k<6;k++){if(amt<1)break;const side=k%2?1:-1,i=k>>1,sw=Math.sin(rt*1.3+k)*8;
    const p0=[LX+side*(10+i*8),LY+16],p1=[LX+side*(60+i*6),GY-320],p2=[LX+side*(50+i*10)+sw,GY-150],p3=[LX+side*(70+i*22)+sw,GY+2];
    ctx.strokeStyle='rgba(4,20,26,.9)';ctx.lineWidth=6-i;ctx.beginPath();ctx.moveTo(...p0);ctx.bezierCurveTo(...p1,...p2,...p3);ctx.stroke();
    ctx.strokeStyle=`rgba(111,232,255,${.5*on+.1})`;ctx.lineWidth=2.2-i*.3;ctx.stroke();
    for(let d=1;d<7;d++){const t=d/7,mt=1-t;ell(mt*mt*mt*p0[0]+3*mt*mt*t*p1[0]+3*mt*t*t*p2[0]+t*t*t*p3[0],mt*mt*mt*p0[1]+3*mt*mt*t*p1[1]+3*mt*t*t*p2[1]+t*t*t*p3[1],1.7,1.7,`rgba(200,255,255,${.5*on})`)}}
  ctx.restore();
}
function jelly(x,y,r,on,t){
  ctx.save();ctx.globalCompositeOperation='lighter';
  const jg=ctx.createRadialGradient(x,y-10,2,x,y-6,r*1.5);jg.addColorStop(0,`rgba(235,253,255,${.9*on+.1})`);jg.addColorStop(.45,`rgba(60,200,255,${.8*on+.1})`);jg.addColorStop(1,'rgba(40,160,255,0)');
  ctx.fillStyle=jg;ctx.beginPath();ctx.ellipse(x,y,r*1.3,r*1.05,0,Math.PI,0);
  for(let k=0;k<=10;k++){const q=k/10;ctx.lineTo(x+r*1.3-q*r*2.6,y+(k%2?10:2)+Math.sin(t*5+k)*3)}ctx.fill();
  ctx.strokeStyle=`rgba(255,255,255,${.5*on+.15})`;ctx.lineWidth=2;for(let k=0;k<4;k++){const a=k*Math.PI/2+t*.4;ctx.beginPath();ctx.ellipse(x+Math.cos(a)*r*.28,y-r*.33+Math.sin(a)*r*.14,r*.2,r*.11,a,0,Math.PI*2);ctx.stroke()}
  ctx.restore();
  ctx.strokeStyle=`rgba(200,250,255,${.6*on+.2})`;ctx.lineWidth=1;for(let k=-3;k<=3;k++){ctx.beginPath();ctx.moveTo(x+k*r*.22,y-r*.95);ctx.quadraticCurveTo(x+k*r*.3,y-10,x+k*r*.36,y+4);ctx.stroke()}
}
function moorings(a){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;chainLinks(LX-20,GY-150,590,GY-104,24,'#4a2a18');chainLinks(LX+20,GY-150,945,GY-2,30,'#4a2a18');ctx.restore()}
/* cine (optional): a sweep played by a cinematic, {dir, pre, s, post} as in sweepA; otherwise the bells follow the beam threats */
function drawBoss3(cine){
  const B=beaconState();const ko=S.mode==='ko'&&S.phase===3?clamp((gt-S.koT)/2,0,1):0;
  const on=(ko?Math.max(0,1-ko*1.6)*(Math.sin(gt*30)>0?1:.3):1)*(B.dim?.35:1);
  ell(LX,GY+8,150,18,'#050e12');
  for(const r of RIBS){ctx.strokeStyle='#0a1418';ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(r.x,GY+4);ctx.quadraticCurveTo(r.x+r.l*10,GY-r.h,r.x+r.l*26,GY-r.h*.9);ctx.stroke()}
  glow(LX,LY,190+B.charge*90,'rgba(90,220,255,.5)',(.4+B.charge*.5)*on);
  ctx.save();if(hasFilter&&gt-S.bossFlash<.15)ctx.filter='brightness(1.9)';
  moorings(1);drawAnchorAt(anchorPose(null));
  spinCine=cine?{...cine,g:gt}:null;spinBells(false,on,B.charge);
  drawPieces(null,.85,true);
  bindings(on,1);
  for(const [side,ph] of[[-1,0],[1,1.7]]){const sw=Math.sin(rt*1.8+ph);ctx.strokeStyle=`rgba(111,232,255,${.45*on+.1})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(LX+side*20,LY+6);ctx.bezierCurveTo(LX+side*90,LY-30+sw*20,LX+side*140,LY+30-sw*30,LX+side*(170+sw*20),LY+80+sw*20);ctx.stroke()}
  jelly(LX,LY,36,on,rt);spinBells(true,on,B.charge);
  if(B.charge>.3&&Math.sin(gt*37)>.2){ctx.save();ctx.globalCompositeOperation='lighter';lampPoses(LX,LY,1).forEach((q,i)=>bolt(q.x,q.y,q.x+q.s*40,q.y-24,(gt*13|0)/13+i*.5,'rgba(220,250,255,.8)',1.5));ctx.restore()}
  if(ko>0){ctx.strokeStyle='rgba(200,250,255,.9)';ctx.lineWidth=2;for(const c of TCR){const n=Math.ceil(c.length*Math.min(1,ko*1.5));ctx.beginPath();for(let i=0;i<n;i++)i?ctx.lineTo(c[i][0],c[i][1]):ctx.moveTo(c[i][0],c[i][1]);ctx.stroke()}}
  for(let i=0;i<6;i++){const k=(rt*.05+i/6)%1;ell(LX-160+k*320,GY-6,70,14,`rgba(160,230,240,${.08*Math.sin(k*Math.PI)})`)}
  ctx.restore();
}
/* transformation: the jellyfish bursts out of the King and rebuilds his parts into the tower */
function drawTransform(){
  const t=gt-S.tfT;spinCine=null;
  if(t<2){ // the King, shaking, heart turning blue
    S.shake=Math.max(S.shake,Math.min(1,t)*4);
    ctx.save();ctx.translate(60,0);drawBoss1();ctx.restore();
  }else{
    if(!S.tfBurst){S.tfBurst=true;S.flashT=gt;S.shake=14;burst(HEART.x,HEART.y,50,'#9ff2ff',9,1.2);burst(HEART.x,HEART.y,20,'#e0b080',6,.8)}
    // jellyfish position: out of the chest, up to hover, then down into the head cup
    const up=eio(clamp((t-2)/1,0,1)),down=eio(clamp((t-7.7)/.9,0,1));
    const hx=LX+Math.sin(t*1.3)*14*(1-down),hy=lerp(lerp(HEART.y,GY-360,up),LY,down),hr=lerp(lerp(12,30,up),36,down);
    moorings(clamp((t-7.6)/.8,0,1));
    const aq=anchorPose(t);drawAnchorAt(aq);
    if(aq.f>.98&&!S.tfAnch){S.tfAnch=true;S.shake=10;burst(aq.x-40,GY,26,'#dff8ff',6,.8,.4)}
    const qs=drawPieces(t,.85);
    // tentacles reaching for each piece while it moves (and holding it while it waits)
    TOWER.forEach((p,i)=>{const q=qs[i];const holding=t<p.t+(p.d||.9)+.15&&t>2.4;if(holding)tentacle(hx,hy+10,q.x,q.y-10,i,1,2.4)});
    if(t<ANCH.t+ANCH.d+.15&&t>2.4)tentacle(hx,hy+10,aq.x,aq.y,99,1,3);
    // place-impact sparks
    TOWER.forEach((p,i)=>{const f=clamp((t-p.t)/(p.d||.9),0,1);if(f>=1&&!p['_d'+S.tfId]){p['_d'+S.tfId]=1;burst(qs[i].x,qs[i].y,10,'#9ff2ff',4,.5)}});
    bindings(1,clamp((t-7.8)/.8,0,1));
    glow(hx,hy,100,'rgba(90,220,255,.8)',.6);jelly(hx,hy,hr,1,rt);
    if(t>8.6&&!S.tfFlash){S.tfFlash=true;S.flashT=gt;burst(LX,LY,50,'#e8fdff',9,1.2)}
  }
  const fk=gt-(S.flashT||-9);if(fk<.5){ctx.fillStyle=`rgba(220,250,255,${.55*(1-fk/.5)})`;ctx.fillRect(0,0,W,H)}
  tfSay(t);
}
/* the screen reader line of the phase III entry (also said by the maquette A16 entry, pharEntree in 52-cine-phases.js) */
function tfSay(t){
  const cap=t<2?_('The parasite wakes in his heart','Le parasite se réveille dans son cœur'):t<3.3?_('The jellyfish bursts from the Elder',"La méduse jaillit du corps de l'Ancien"):t<8.6?_('Its tentacles rebuild the pieces','Ses tentacules réassemblent les morceaux'):_('The Drowned Lighthouse lights up','Le Phare Noyé s\'allume');
  if(S.tfCap!==cap){S.tfCap=cap;say(cap+'.')}
}
function drawBeacon(){
  for(const th of S.threats){
    // the King's wave: it swells at the foot of the tower, rolls across the reef, then ebbs back
    if(th.k==='kwave'&&gt>=th.t0&&gt<=th.ts+th.D+1){
      if(gt<th.ts){const k=(gt-th.t0)/(th.ts-th.t0);drawWave(LX-110,10+70*eout(k),.5+.5*k);if(k>.5&&Math.random()<.4)burst(LX-110+Math.random()*80,GY-30,2,'#e6f8f2',3,.5,.3)}
      else if(gt<=th.ts+th.D){const s=(gt-th.ts)/th.D,bx=940-1000*s;drawWave(bx,96,1);if(Math.abs(bx-HX)<90&&S.holding)burst(HX+30+(Math.random()-.5)*60,GY-80-Math.random()*60,2,'#e6f8f2',4,.4)}
      else{const q=(gt-th.ts-th.D)/1;ctx.save();ctx.globalAlpha=1-q;ctx.scale(-1,1);drawWave(-lerp(-60,700,eio(q)),40*(1-q*.5),1);ctx.restore()}}
    if(th.k==='beam'&&gt>=th.t0&&gt<=th.ts+th.D+.1){
      let bx;if(gt<th.ts){bx=th.dir<0?940:-60;const k=(gt-th.t0)/(th.ts-th.t0),lo=lampPoses(LX,LY,1)[th.dir<0?1:0];
        if(th.dark&&gt<th.t0+th.dark)lampDark(lo,1);   // the lamp goes out, then a thin cone warns where the sweep starts (a band with its direction: hold)
        else{ctx.save();ctx.globalCompositeOperation='lighter';glow(lo.x,lo.y,60,'rgba(200,250,255,.9)',.15+.55*k);ctx.restore()}   // the lamp lights up slightly before the sweep, nothing else
        continue}
      const s=(gt-th.ts)/th.D;bx=th.dir<0?940-1000*s:-60+1000*s;
      ctx.save();ctx.globalCompositeOperation='lighter';beamShape(bx,1,th.dir<0?1:-1);ctx.restore();
      if(Math.abs(bx-HX)<90&&S.holding){burst(HX+(Math.random()-.5)*120,GY-60-Math.random()*40,1,'#e8fdff',3,.3)}
    }
    if(th.k==='bolt'&&gt>=th.t0){const o=lampPoses(LX,LY,1)[th.side!=null?th.side:th.seed<.5?0:1];
      if(!th.done){const k=clamp((th.ti-gt)/(th.ti-th.t0),0,1);if(LB.help.on()){ctx.strokeStyle=`rgba(180,250,255,${.85-k*.4})`;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(HX,GY,24+60*k,6+14*k,0,0,Math.PI*2);ctx.stroke()}   // ring under the feet: a help cue
        crackle(o,clamp((gt-th.t0)/(th.ti-th.t0),0,1));   // electricity crackles round the lamp that will fire (a dot / circle: tap)
        glow(o.x,o.y,60,'rgba(200,250,255,.9)',k<.25?.8:0)}
      else if(gt-th.okT<.22){ctx.save();ctx.globalCompositeOperation='lighter';
        if(th.res==='ok'){bolt(o.x,o.y,HX+6,GY-150,th.seed,'rgba(220,250,255,.95)',4);bolt(HX+6,GY-150,HX-140,GY-260,th.seed+.3,'rgba(160,240,255,.8)',2.5)}
        else bolt(o.x,o.y,HX,GY-40,th.seed,'rgba(220,250,255,.95)',4);
        ctx.restore()}
    }
    if(th.k==='spike'&&gt>=th.t0){
      if(!th.done)fissure(th,clamp((gt-th.t0)/(th.ti-th.t0),0,1));
      else if(gt-th.okT<.5){const e=(gt-th.okT)/.5;
        if(th.res==='hit')reefSpikes(HX,1,1-e);
        else{reefSpikes(HX,1,Math.max(0,1-e*4));if(!th.bf){th.bf=1;burst(HX+8,GY-30,16,'#ffe9a8',6,.6,.5);burst(HX+8,GY-10,8,'#fff6d6',4,.5,.3)}}}   // blocked: the spike breaks into golden splinters
    }
    if(th.k==='chunk'&&!th.done&&gt<th.tl&&Math.random()<.35){const o=TOWER[th.ri].e;burst(o.x+(Math.random()-.5)*30,o.y+8,1,'#9aa9a6',2,.5,.2)}   // dust rising from the cracked stone
  }
  // rage 1 (Night of the Lighthouse): both lamps are out, each one lights while it fires
  {let a=1e9,z=-1e9;for(const th of S.threats)if(th.night){a=Math.min(a,th.t0);z=Math.max(z,th.ti)}
    if(gt>=a-.2&&gt<=z+.3){const Q=lampPoses(LX,LY,1);for(let i=0;i<2;i++){if(!S.threats.some(th=>th.night&&th.side===i&&gt>=th.t0&&gt<=th.ti+.1))lampDark(Q[i],1)}}}
  if(S.lampOut&&gt<S.lampOut.until)lampDark(lampPoses(LX,LY,1)[S.lampOut.i],1);   // a countered bolt puts out the lamp that fired it, for 1 s
}
/* a lamp that is out (dark halo over the bell), the crackle round a lamp about to fire */
function lampDark(o,a){ctx.save();const g=ctx.createRadialGradient(o.x,o.y,2,o.x,o.y,44);g.addColorStop(0,`rgba(4,12,16,${.85*a})`);g.addColorStop(1,'rgba(4,12,16,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(o.x,o.y,44,0,TAU);ctx.fill();ctx.restore()}
function crackle(o,u){ctx.save();ctx.globalCompositeOperation='lighter';const n=Math.floor(gt*24);glow(o.x,o.y,40+20*u,'rgba(200,250,255,.9)',.25+.45*u);
  for(let i=0;i<5;i++){const a=((n*7+i*72)%360)*Math.PI/180,r0=8,r1=24+((n+i*3)%5)*5;bolt(o.x+Math.cos(a)*r0,o.y+Math.sin(a)*r0,o.x+Math.cos(a)*r1,o.y+Math.sin(a)*r1,(n+i)/50,'rgba(210,252,255,.9)',1.4)}ctx.restore()}
/* riposte of phase III, one yellow-white drawing per spell (k = progress 0..1 of S.cnt, u = progress 0..1 of the spell's window COUNTER3.win).
   The drawing only; the rule (clean series, riposte, boss -1 HP) is in closePat. Drawn with 'lighter' (drawCounter). Spells without a drawing of
   their own (whip, ring, rain, kwave, cross, tide): the generic streak (tap) or wave (hold). */
const polyAt=(pts,u)=>{let L=0;const d=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y);d.push(l);L+=l}
  let r=L*u;for(let i=0;i<d.length;i++){if(r<=d[i]||i===d.length-1){const f=d[i]?Math.min(1,r/d[i]):1;return{i,x:lerp(pts[i].x,pts[i+1].x,f),y:lerp(pts[i].y,pts[i+1].y,f)}}r-=d[i]}};
/* a jagged streak along the points pts up to the fraction u of its length */
function streak(pts,u,wd,a){const h=polyAt(pts,u),C=COUNTER3.col,n=(gt*13|0)/13;
  for(let j=0;j<=h.i;j++)bolt(pts[j].x,pts[j].y,j<h.i?pts[j+1].x:h.x,j<h.i?pts[j+1].y:h.y,n+j*.37,`rgba(${C},${a})`,wd);
  return h}
const headQ=()=>ecPose(S.ecPhi/.55)[EHEAD];
const C3={
  /* Bolt: ricochet off the ground back to the lamp that fired it, which goes out for COUNTER3.lampOut s */
  bolt(c,u,O,C){const to=lampPoses(LX,LY,1)[c.side||0],h=streak([O,{x:lerp(O.x,to.x,.45),y:GY-26},to],Math.min(1,u*1.25),3.5,1-.4*u);glow(h.x,h.y,34,`rgba(${C},.9)`,.7*(1-u));
    if(u>=1&&!c.fx3){c.fx3=1;burst(to.x,to.y,14,'#fff3c4',5,.5);S.lampOut={i:c.side||0,until:gt+COUNTER3.lampOut}}},
  /* Beam: a ray sent back at the lamp, which bursts into sparks */
  beam(c,u,O,C){const to=lampPoses(LX,LY,1)[c.side||0],e=Math.min(1,u*1.6),x=lerp(O.x,to.x,e),y=lerp(O.y,to.y,e);
    ctx.strokeStyle=`rgba(${C},${1-.5*u})`;ctx.lineWidth=11*(1-u*.6)+2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(O.x,O.y);ctx.lineTo(x,y);ctx.stroke();glow(x,y,46,`rgba(${C},.9)`,.8*e);
    if(u>=1&&!c.fx3){c.fx3=1;burst(to.x,to.y,26,'#fff3c4',7,.8,.3);burst(to.x,to.y,10,'#ffffff',4,.5)}},
  /* Tower piece: the stone struck back hits the ring it came from, the tentacle that threw it recoils */
  chunk(c,u,O,C){const r=TOWER[c.ri!=null?c.ri:RINGS[0]].e,fl=clamp(u/.5,0,1),rc=eio(clamp((u-.5)/.5,0,1));
    if(u<.5){const x=lerp(O.x,r.x,eout(fl)),y=lerp(O.y,r.y,eout(fl))-Math.sin(Math.PI*fl)*40,a=gt*18;ctx.fillStyle=`rgba(${C},.95)`;ctx.beginPath();
      for(let i=0;i<5;i++){const q=a+i*Math.PI*2/5,rr=i%2?9:13;i?ctx.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr):ctx.moveTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr)}ctx.closePath();ctx.fill();glow(x,y,30,`rgba(${C},.9)`,.6)}
    else{tentacle(LX,LY+10,lerp(r.x,LX,rc*.7),lerp(r.y,LY+10,rc*.7),5,1,3);glow(r.x,r.y,50*(1-rc),`rgba(${C},.9)`,.7*(1-rc))}
    if(u>=.5&&!c.fx3){c.fx3=1;burst(r.x,r.y,16,'#fff3c4',6,.6,.4);burst(r.x,r.y,8,'#9aa9a6',4,.6,.4)}},
  /* Reef spike: a golden pulse runs along the ground, the spike rises at the tower's foot and breaks into golden splinters */
  spike(c,u,O,C){const xs=LX-90,run=clamp(u/.55,0,1),x=lerp(HX+30,xs,eout(run));
    if(u<.55){glow(x,GY-6,40,`rgba(${C},.9)`,.8);ctx.strokeStyle=`rgba(${C},.8)`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(HX+30,GY-4);ctx.lineTo(x,GY-4);ctx.stroke()}
    else if(u<1){const e=clamp((u-.55)/.25,0,1);ctx.save();ctx.globalCompositeOperation='source-over';reefSpikes(xs,eout(e),1);ctx.restore();glow(xs,GY-30,60,`rgba(${C},.9)`,.5*e)}
    if(u>=1&&!c.fx3){c.fx3=1;burst(xs,GY-30,22,'#ffe9a8',7,.7,.5);burst(xs,GY-14,10,'#fff6d6',4,.5,.3)}},
  /* Anchor: sparks run up the chain (hold), then a link is cut (tap) */
  anchor(c,u,O,C){const a=ANCH.e,b=ANCH.s,ch=.55,m={x:lerp(a.x,b.x,.5),y:lerp(a.y,b.y,.5)};
    if(u<ch){const e=u/ch;for(let i=0;i<7;i++){const q=(e*1.4+i/7)%1;ell(lerp(a.x,b.x,q)+(Math.random()-.5)*6,lerp(a.y,b.y,q)+(Math.random()-.5)*6,2.2,2.2,`rgba(${C},${.9})`)}
      bolt(a.x,a.y,lerp(a.x,b.x,e),lerp(a.y,b.y,e),(gt*16|0)/16,`rgba(${C},.8)`,1.6)}
    else{const e=clamp((u-ch)/(1-ch),0,1),d=26*eout(e);glow(m.x,m.y,50*(1-e),`rgba(${C},.95)`,.9);
      for(const s of[-1,1]){ctx.strokeStyle=`rgba(${C},${1-e})`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(m.x+s*d*.5,m.y+s*d*.9+e*e*30,7,4,s*.6,0,Math.PI*2);ctx.stroke()}}
    if(u>=ch&&!c.fx3){c.fx3=1;burst(m.x,m.y,16,'#fff3c4',6,.6,.2)}},
  /* Big bell: a golden ring silences it, it is left cracked */
  bell(c,u,O,C){const q=headQ(),r=40+150*eout(u);
    for(let i=0;i<2;i++){const e=clamp(u*1.4-i*.25,0,1);if(e<=0||e>=1)continue;ctx.strokeStyle=`rgba(${C},${.95*(1-e)})`;ctx.lineWidth=7*(1-e)+1;ctx.beginPath();ctx.ellipse(q.x,q.y,40+150*eout(e),(40+150*eout(e))*.55,0,0,Math.PI*2);ctx.stroke()}
    if(u>.25){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r||0);ctx.scale(q.sc||1,q.sc||1);ctx.strokeStyle=`rgba(${C},.95)`;ctx.lineWidth=2.4;crackLine(CRACK,clamp((u-.25)/.4,0,1));ctx.restore()}
    if(u>=.45&&!c.fx3){c.fx3=1;burst(q.x,q.y-10,14,'#fff3c4',5,.6,.3)}},
  /* Tower shard: the absorbed blast is thrown back at the tower in a spray */
  shard(c,u,O,C){const J=bossCore(),e=Math.min(1,u*1.7);
    for(let i=-3;i<=3;i++){const t={x:J.x+i*26,y:J.y+Math.abs(i)*8-10};bolt(O.x,O.y,lerp(O.x,t.x,e),lerp(O.y,t.y,e),(gt*15|0)/15+i*.21,`rgba(${C},${.85-.4*u})`,2.4-Math.abs(i)*.3)}
    glow(J.x,J.y,40+70*e,`rgba(${C},.9)`,.7*e*(1-u*.5));
    if(e>=1&&!c.fx3){c.fx3=1;burst(J.x,J.y,30,'#fff3c4',8,.8,.2);burst(J.x,J.y,12,'#ffffff',5,.5)}},
  /* Sound wave: the clean series sends an inverse wave back (each wave was cancelled by a ring when blocked, see drawEclGame) */
  sonic(c,u,O,C){const x=lerp(HX+40,LX-60,eout(u)),y=GY-80;
    for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(${C},${(.9-i*.22)*(1-u*.5)})`;ctx.lineWidth=4-i;ctx.beginPath();ctx.ellipse(x-i*14,y,16+i*5,70+i*6,0,-Math.PI*.45,Math.PI*.45);ctx.stroke()}
    if(u>=1&&!c.fx3){c.fx3=1;burst(LX-60,y,18,'#fff3c4',6,.6,.2)}},
  /* Dazzle (final rage of Part 1): the absorbed light goes back to the central lighthouse; the KO that follows is the usual one (it breaks) */
  dazzle(c,u,O,C){const e=Math.min(1,u*1.5),x=lerp(O.x,LX,e),y=lerp(O.y,LY,e);
    ctx.strokeStyle=`rgba(${C},.95)`;ctx.lineWidth=6+16*u;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(O.x,O.y);ctx.lineTo(x,y);ctx.stroke();
    glow(x,y,60+120*u,`rgba(${C},.95)`,.5+.5*u);glow(LX,LY,60+190*u,`rgba(${C},.9)`,u);
    if(u>=1&&!c.fx3){c.fx3=1;S.shake=Math.max(S.shake,8);burst(LX,LY,40,'#fff6d6',9,1)}}
};
function counter3(k){
  if(P3DA.ok())return;   // forme I : la riposte est dessinée par 42-beacon-da-game.js (code des maquettes)
  const c=S.cnt,sp=c.spell||'bolt',kind=COUNTER3.sp[sp]||'tap',lo=lampPoses(LX,LY,1),O={x:S.orbX,y:S.orbY},C=COUNTER3.col,W3=COUNTER3.win[sp];
  if(C3[sp]){const u=clamp((k-W3[0])/(W3[1]-W3[0]),0,1);if(u>0)C3[sp](c,u,O,C);return}
  const to=sp==='ring'?lo[c.side||0]:sp==='kwave'?{x:LX-60,y:GY-60}:sp==='glas'?{x:HX+12,y:GY-250}:{x:LX,y:S.form===2?ECY:LY};
  const W=COUNTER3[kind],u=clamp((k-W[0])/(W[1]-W[0]),0,1);if(u<=0)return;
  if(k<=W[1]+.15){if(kind==='tap'){ctx.strokeStyle=`rgba(${C},${1-.6*u})`;ctx.lineWidth=7*(1-u)+2;ctx.beginPath();ctx.moveTo(O.x,O.y);ctx.lineTo(lerp(O.x,to.x,Math.min(1,u*2.2)),lerp(O.y,to.y,Math.min(1,u*2.2)));ctx.stroke()}
  else{const r=40+280*eout(u);ctx.strokeStyle=`rgba(${C},${.9*(1-u)})`;ctx.lineWidth=6*(1-u)+1;ctx.beginPath();ctx.ellipse(O.x,O.y,r,r*.55,0,0,Math.PI*2);ctx.stroke();glow(to.x,to.y,60,`rgba(${C},.9)`,.6*u)}}
  if(u>=1&&!c.fx3){c.fx3=1;burst(to.x,to.y,14,'#fff3c4',5,.5)}}
/* reef spikes (were ice): black rock thrusting up from the sea floor, a little foam. Tell: the rock splits and foams
   under the Watcher (k 0..1); hit: the spikes (a = opacity) */
/* the corals of a reef spike: they shoot out of the ground one after the other, from the tower towards the Watcher (the front advances in `tell` s); the spike bursts out at his feet
   when the front arrives. th = the spike, k = progress 0..1 of its tell */
function coral(x,h,R,a){ctx.save();ctx.globalAlpha*=a;ctx.lineCap='round';
  const lean=(R()-.5)*14,br=[[.45,-1],[.62,1],[.8,-.6]];
  for(const pass of[0,1]){ctx.strokeStyle=pass?'#c8574c':'#2b0e10';ctx.lineWidth=pass?3.2:6.5;ctx.beginPath();ctx.moveTo(x,GY+5);ctx.lineTo(x+lean,GY+5-h);
    for(const [u,d] of br){const bx=x+lean*u,by=GY+5-h*u;ctx.moveTo(bx,by);ctx.lineTo(bx+d*h*.32,by-h*.3)}ctx.stroke()}
  ell(x+lean,GY+5-h,2.6,2.6,'#f19a86');for(const [u,d] of br)ell(x+lean*u+d*h*.32,GY+5-h*u-h*.3,2.2,2.2,'#f19a86');ctx.restore()}
function fissure(th,k){const x1=HX+8,x0=LX-90,N=BEACON_FX.spike.corals,R=mulberry(Math.floor(th.seed*1e6));
  for(let i=0;i<N;i++){const u=i/N,g=clamp((k-u*.85)/.14,0,1),x=lerp(x0,x1-34,u)+(R()-.5)*12,h=(16+R()*20)*(.7+.5*u),r=mulberry(i*31+Math.floor(th.seed*1e3));if(g>0)coral(x,h*eout(g),r,1)}}
function spikeTell(x,k,seed){const R=mulberry(Math.floor(seed*1e6));ctx.lineWidth=2;
  for(let i=0;i<5;i++){const a=R()*Math.PI,ex=x+Math.cos(a)*70*k,ey=GY+6+Math.sin(a)*14*k;ctx.strokeStyle=`rgba(0,0,0,${.5+k*.4})`;ctx.beginPath();ctx.moveTo(x,GY+6);ctx.lineTo(ex,ey);ctx.stroke();
    ell(ex,ey,2+k*2,1+k,`rgba(225,245,240,${.3+k*.5})`)}
  for(let i=0;i<4;i++){const b=(gt*3+i*.25)%1;ell(x+(R()-.5)*50,GY+4-b*10*k,1.5,1.5,`rgba(225,245,240,${(1-b)*k*.8})`)}}
function reefSpikes(x,k,a){if(a<=0)return;ctx.save();ctx.globalAlpha*=a;
  for(let i=-2;i<=2;i++){const bx=x+i*14,h=(70-Math.abs(i)*16)*k;ctx.beginPath();ctx.moveTo(bx-9,GY+4);ctx.lineTo(bx-2,GY+4-h*.6);ctx.lineTo(bx+1,GY+4-h);ctx.lineTo(bx+9,GY+4);ctx.closePath();
    ctx.fillStyle='#0b1214';ctx.fill();ctx.strokeStyle='rgba(120,220,205,.45)';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(bx-2,GY+4-h*.6);ctx.lineTo(bx+1,GY+4-h);ctx.stroke();
    ell(bx+1,GY+4-h,3.5,2,'rgba(230,248,244,.85)');ell(bx-5,GY+2,6,2.5,'rgba(230,248,244,.5)')}
  ctx.restore()}
/* the tower's sweeping beam, from the mouth of the casting bell (side: 1 = right bell, the default, -1 = left bell), at its exact
   point and angle in this frame: the slit lies across the mouth, and fades in/out with the mouth turning onto the beam (w) */
function beamShape(bx,a,side){const o=lampPoses(LX,LY,1)[side<0?0:1];if(o.cast)a*=o.w;if(a<=0)return;const nx=-o.m.y*9,ny=o.m.x*9,g=ctx.createLinearGradient(o.x,o.y,bx,GY);g.addColorStop(0,`rgba(220,252,255,${.85*a})`);g.addColorStop(1,`rgba(110,230,255,${.28*a})`);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(o.x+nx,o.y+ny);ctx.lineTo(o.x-nx,o.y-ny);ctx.lineTo(bx+80,GY+16);ctx.lineTo(bx-80,GY+16);ctx.closePath();ctx.fill();ell(bx,GY+4,90,12,`rgba(200,250,255,${.25*a})`)}

