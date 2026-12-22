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
/* riposte of phase III, visual only: yellow-white of the lantern (drawn by 43-p3-da-game.js and 46-p3-form2-da-game.js);
   lampOut = s the lamp that fired a countered bolt stays out */
const COUNTER3={col:'255,246,204',lampOut:1};
/* guard of phase III, visual only (decision of 6 Nov 2026, to tune by eye). TAP = an arc of light in front of the Watcher, turned towards the
   threat, `arc.dur` s, sparks at the point of impact, no bubble. HOLD = the blue dome, only while the gesture is held: it appears after `dome.delay` s
   (so that a tap never shows it), fades in over `dome.fade` s, thin outline, `dome.fill` of opacity inside, gone at once on release. */
/* DIFFICULTY of the Lighthouse, phase III (decision of 6 Nov 2026, section D; easy / normal / hard, vdk()). No speed multiplier: the rhythm between hits stays Normal's
   in real seconds. rain = small bells of the rage 1 of Part 2 (one less in Normal and Hard); tell = x on the warning time of each spell (bolt, beam dark + cone, dust, spike front, anchor and crossing sweeps, bell shadow, shard glow, wave and knell
   flights...; `night.lit` and the Morse have their own); holdTol = s of grace after a beam has passed
   for a late release (see stops); tapInBubble = a tap threat landing while the bubble is held is stopped (Easy only; Normal and Hard: not stopped).
   Elements: night = bolts of the Night of the Lighthouse and the lamp's lighting before the shot; crossDark = black between the two sweeps; salvo = stones; spike = start of each spike
   in the series (s from the first; Hard: a fourth, off the beat); blows = knells of the held bell; sonic = waves (n, shrink 1 = constant pace); glas = knells; sig = Hard signature.
   Fatigue of the hold (FATIGUE below, max = fatMax); rest = s without guard once the dome bursts. */
/* ring = rings of the tower thrown in Part 2 [before, after the first rage]; storm = rings fired by the side lanterns in the bell storm (Part 2): number of elements only, the rhythm stays Normal's (decision of 1 Dec 2026: Easy 3 and 3, too many before) */
/* Facile : moins de coups rapides dans un sort (anneaux 2, tempête 2, pluie 4, onde 2-3), rythme du Normal (décision du 20 déc. 2026, docs/decisions/2026-12-20-facile-doux.md) */
const PHARE_DIFF={
  easy:{ring:[2,2],storm:2,rain:4,tell:1.5,holdTol:.2,tapInBubble:true,night:{n:3,lit:.5},crossDark:.6,salvo:[2,2],spike:[0,1.05],blows:2,sonic:{n:[2,3],shrink:1},glas:5,sig:false,rest:.6},
  normal:{ring:[3,5],storm:4,rain:5,tell:1,holdTol:0,tapInBubble:false,night:{n:4,lit:.3},crossDark:.4,salvo:[2,3],spike:[0,1.05,1.45],blows:3,sonic:{n:[4,5],shrink:.88},glas:6,sig:false,rest:.9},
  hard:{ring:[3,5],storm:4,rain:5,tell:1,holdTol:0,tapInBubble:false,night:{n:4,lit:.3},crossDark:.4,salvo:[2,3],spike:[0,1.05,1.45,2.0],blows:3,sonic:{n:[4,5],shrink:.88},glas:6,sig:true,rest:1.2}};
/* COMBOS of the Phare (decision of 17 Nov 2026, docs/decisions/2026-11-17-phare-c2-equilibrage.md): size of the series of spells (one counter each) per difficulty, part (1 = form I, 2 = form II)
   and stage (0 before the first rage, 1 after). Each entry lists the sizes the draw picks from at random, all equiprobable: [1,2] = a single spell or a combo of 2, one time in two;
   [2,3] = always a combo, 2 or 3 spells, heads or tails. Easy: no combo. No speed multiplier: the rhythm inside a spell and between spells stays Normal's. */
const PHARE_COMBO={easy:[[[1],[1]],[[1],[1]]],normal:[[[1],[1,2]],[[2],[2,3]]],hard:[[[1],[1,2]],[[2],[2,3]]]};   // Hard = Normal's combos; it keeps the signature and the 4th spike (decision of 19 Dec 2026)
const comboSize=(part,stage)=>pick(PHARE_COMBO[vdk()][part-1][stage]);
// a series of n different spells of the pool, one after the other (the pool is kept as is)
const comboOf=(pool,n)=>pool.map(fn=>[Math.random(),fn]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1]);
/* fatigue of the hold: the count starts again when the gesture has been released for more than `reset` s; the dome warns at `warn` of the max (trembles, amber outline) */
const FATIGUE={reset:.15,warn:.75,amber:LB.DOME_FX.amber};
const PD=()=>PHARE_DIFF[vdk()];
const bellSpan=Z=>(Z.blows-1)*BEACON_FX.bell.step+BEACON_FX.bell.tail;
/* fatigue of the hold: one table for every chapter, by difficulty (LB.HERO_T.release.fatigue, shared/js/16-hero.js; decision of Kevin, 9 Dec 2026) */
const fatMax=dk=>LB.HERO_T.release.fatigue[dk];
const GUARD_FX={arc:{dur:.2,r:78,span:.55,w:7,sparks:10},dome:LB.DOME_FX};
/* the shadow of the dome: drawn (dashed outline, `fill` of opacity) while the first beam waits for the hold (BEACON_LEARN, Easy and Normal); nothing after it */
const GHOST_DOME={r:LB.DOME_FX.r,lineA:.8,fill:.07,dash:[10,8]};
/* the pulse of the Watcher's lantern in the entry cinematic of phase III (CINE_P3.guard): the halo swells `freq` times a second between `base` and `peak` */
const PULSE_FX={freq:2.4,base:.25,peak:.95};
const LX=760,LY=GY-333;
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
   per unit of aim, back = s of the easy return to the post, align = share of the
   tell over which the casting bell's mouth turns onto the beam).
   lampPoses keeps its old contract (index 0 = left, 1 = right at rest, point = middle of the mouth, s = side) so the beams,
   bolts and form II keep reading the bells from it */
const SPIN={rx:70,ry:12,y:24,d:.14,span:500,back:.8,align:.35};
const TAU=Math.PI*2;
/* orbit angle that aims the casting bell at the reef point bx (dir < 0: right bell, sweeping leftwards; dir > 0: left bell),
   the bell passing in front of the tower */
function aimA(dir,bx){const c=clamp((bx-LX)/SPIN.span,-1,1);return dir<0?Math.acos(c):-Math.acos(-c)}
/* one sweep: pre 0..1 (the tell), s 0..1 (the sweep), post 0..1 (easy return to the post) */
function sweepA(dir,pre,s,post){const b0=dir<0?940:-60,b1=dir<0?-60:940;
  if(post>0){const Ae=aimA(dir,b1);return lerp(Ae,Math.round(Ae/TAU)*TAU,eio(clamp(post,0,1)))}
  if(s>0)return aimA(dir,lerp(b0,b1,s));
  return aimA(dir,b0)*eio(clamp(pre,0,1))}
/* the sweep being cast this frame, worked out afresh at each call (so the bells, the beam, its glow and the cone read the same
   angle and point in the same frame, whatever the drawing order): i = casting bell (0 left, 1 right), A = orbit angle,
   bx = reef point the beam aims at, w = 0..1 how far the casting bell's mouth is turned onto the beam (eased in over
   SPIN.align of the tell, out over the return). Reads the beam threats only, never writes them; spinMem keeps the end of
   the last sweep for the return */
let spinMem=null;
function castOf(dir,pre,s,post){pre=clamp(pre,0,1);s=clamp(s,0,1);post=clamp(post,0,1);const b0=dir<0?940:-60,b1=dir<0?-60:940;
  return{i:dir<0?1:0,A:sweepA(dir,pre,s,post),bx:post>0?b1:s>0?lerp(b0,b1,s):b0,w:post>0?1-eio(post):s>0?1:eio(clamp(pre/SPIN.align,0,1))}}
function castNow(){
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
/* the screen reader line of the phase III entry (also said by the maquette A16 entry, pharEntree in 84-cine-phases.js) */
function tfSay(t){
  const cap=t<2?_('The parasite wakes in his heart','Le parasite se réveille dans son cœur'):t<3.3?_('The jellyfish bursts from the Elder',"La méduse jaillit du corps de l'Ancien"):t<8.6?_('Its tentacles rebuild the pieces','Ses tentacules réassemblent les morceaux'):_('The Drowned Lighthouse lights up','Le Phare Noyé s\'allume');
  if(S.tfCap!==cap){S.tfCap=cap;say(cap+'.')}
}
