/* colour between a and b (3 channels): the string only depends on the three rounded values, so it is looked up in a small table (no array or string per particle and frame) */
const LERPC_CACHE=new Map();
function lerpC(a,b,k){const r=Math.round(lerp(a[0],b[0],k)),g=Math.round(lerp(a[1],b[1],k)),bl=Math.round(lerp(a[2],b[2],k)),key=((r+512)*2048+(g+512))*2048+(bl+512);
  let s=LERPC_CACHE.get(key);if(s===undefined){if(LERPC_CACHE.size>4096)LERPC_CACHE.clear();s=`rgb(${r},${g},${bl})`;LERPC_CACHE.set(key,s)}return s}
/* ================= GAME: Silent Bells (Ember Bridge, chapter II) ================= */
const ORDER=[2,1,3];               // phase I = the Voice, II = the King, III = the Beacon
const gpOf=id=>ORDER.indexOf(id)+1;
/* phase texts (chapters/ch2-silent-bells/CH2-SPEC.md): eye = phase title, boss = name (card title), desc = entry panel, end = end panel */
const PH=[null,
 {eye:()=>_('Phase II · The Hold','Phase II · La cale'),
  desc:()=>_('Beneath the Lighthouse, the hold of a stranded ship is wedged into the foundations. The iron, eaten away by salt, looks centuries old. A giant anchor lies at the far end.',"Sous le Phare, la cale d'un navire échoué est coincée dans les fondations. Le fer, rongé par le sel, semble là depuis des siècles. Au fond repose une ancre géante."),
  end:()=>_('After years of waiting, by the light of the moon, only silence answers him.',"Après des années d'attente, à la lueur de la lune, seul le silence lui répond."),
  head:()=>_('Phase II of III · The Hold','Phase II sur III · La cale'),boss:()=>_('The Rust Elder',"L'Ancien de Rouille"),btn:()=>_('Block','Bloquer'),
  aria:()=>_("The Watcher facing the Rust Elder, a colossus of bells armed with an anchor","Le Veilleur face à l'Ancien de Rouille, un colosse de cloches armé d'une ancre")},
 {eye:()=>_('Phase I · The Mirror Hall','Phase I · La salle des reflets'),
  desc:()=>_("A strange heaviness settles over the foot of the Lighthouse. Crystalline sounds ring out across the vastness. Among these suspended echoes, a voice drifts through the air, steeped in deep sorrow.","Une étrange pesanteur enveloppe le pied du Phare. Des sonorités cristallines résonnent dans l'immensité. Parmi ces échos suspendus, une voix flotte dans l'air, empreinte d'une profonde tristesse."),
  end:()=>_("The Voice fades in a last murmur, familiar to the Watcher.","La Voix s'éteint dans un dernier murmure, familier au Veilleur."),
  head:()=>_('Phase I of III · The Mirror Hall','Phase I sur III · La salle des reflets'),boss:()=>_('The Hollow Voice','La Voix Creuse'),btn:()=>_('Dodge','Esquiver'),
  aria:()=>_('The Watcher facing the Hollow Voice, a figure with a cracked mirror face','Le Veilleur face à la Voix Creuse, une silhouette au visage de miroir fêlé')},
 {eye:()=>_('Phase III · The Reefs','Phase III · Les récifs'),
  desc:()=>_('The sea has drawn back. The ships it took sleep on the reef, their wrecks given over to a presence that knows neither rest nor forgetting.',"La mer s'est retirée. Les navires qu'elle a pris dorment sur le récif, leurs carcasses livrées à une présence qui ne connaît ni repos ni oubli."),
  end:()=>_("In the wreckage lies the Lighthouse's bell, cracked and silent.","Dans les décombres gît la cloche du Phare, fêlée et muette."),
  head:()=>_('Phase III of III · The Reefs','Phase III sur III · Les récifs'),boss:()=>S.form===2?_('The Bottomless','La Sans-Fond'):_('The Drowned Lighthouse','Le Phare Noyé'),btn:()=>_('Block','Bloquer'),
  aria:()=>_("The Watcher on the reefs facing the Drowned Lighthouse, a tower made of the Elder's body, crowned by an electric jellyfish","Le Veilleur sur les récifs face au Phare Noyé, une tour faite du corps de l'Ancien et couronnée d'une méduse électrique")}
];
/* HUD of the series (LB.hud): bars, rage marks, boss name, header line, action button, phase track (hidden in the Trial) */
function hud(){
  LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,rageMarks());
  const P=PH[S.phase];LB.hud.set({boss:P.boss(),head:P.head(),ward:P.btn(),player:LB.tx(CHAPTER.player)});
  $('c').setAttribute('aria-label',P.aria());document.body.dataset.ph=S.phase;
  LB.hud.track(gpOf(S.phase),{trial:!!S.d.trial});
}

/* ================= spells, anger and final assaults ================= */
/* rages and final assaults: nothing written on screen (the sound and the attacks tell it); the screen reader gets the name */
function banner(txt,sub){say(sub?txt+'. '+sub:txt);MUSIC.fx('sting');MUSIC.fx('rumble')}
/* rages, as in Ember Bridge (shared/js/18-boss-diff.js LB.BOSS_DIFF, 30-p2-logic.js qTurn / qRage): when the boss's HP has
   reached a threshold of S.d.bd.rages (rages3 in phase III), his next turn is a roar (LB.BOSS_RULES.rageDur, rageDur2 for the next ones: shake, flash, sting),
   then his rage spell (the signature spell of the phase), then the second-half patterns; the final assault comes at
   LB.BOSS_RULES.finalHp. The boss bar marks the thresholds (pips underlined, as in Ember Bridge). */
const rageAt=()=>LB.rageHp(S.d.bd,S.phase);   // rage thresholds of the current phase
const rageMarks=()=>LB.hud.marks(rageAt(),LB.BOSS_RULES.finalHp);   // both forms of phase III end on a final assault (form I: Dazzle, form II: Knell)
function rageBanner(n){
  if(S.phase===2){if(n!==1)banner(_('Echoes','Échos'),_('Three voices, one real. Only real orbs cast a shadow; the reflections shatter one by one.','Trois voix, une seule vraie. Seules les vraies orbes ont une ombre ; les reflets se brisent un à un.'));}   // rage 1 = the Cry: no word on screen
  else if(S.phase===1){banner(_('Turquoise heart','Cœur turquoise'),_('The Bottomless takes control: every attack calls a toll.','La Sans-Fond prend le contrôle : chaque attaque appelle un glas.'));MUSIC.fx('heart')}
  else if(S.form===2)banner(_('Bell storm','Tempête de cloches'),_('The side lanterns fire rings in turn, then the trap bell falls.','Les lanternes latérales tirent des anneaux tour à tour, puis la cloche-piège tombe.'));
  else banner(_('Rising tide','Marée montante'),_('The wave floods the reefs; spikes rise as it ebbs.','La vague noie les récifs ; des pics jaillissent quand elle se retire.'));
}
/* shard rain (phase I), aligned on Ember Bridge's stone rain (30-p2-logic.js qRoar / qResolve / qHurt):
   spacing between two shards drawn at random in [lo, hi] s (Normal and Easy .32-.62, Hard .55-.9: the Hard window is
   shorter, so the rhythm is slower), not scaled by the attack speed; in Hard, `grace` s more after the impact (irregular
   rhythm); a shard that hits stuns only `hurt` s. PROVISIONAL, from Ember Bridge. */
const RAIN={normal:[.32,.62],hard:[.32,.62],grace:.13,hurt:.14};   // Hard = Normal's spacing (decision of 19 Dec 2026, docs/decisions/2026-12-19-c2-difficile-facile.md)
/* new spells (chapters/ch2-silent-bells/CH2-SPEC.md, « Sorts et rages »): times in seconds, multiplied by f (Normal's rhythm, see RHY: the same in every difficulty).
   PROVISIONAL values, taken from the neighbouring spells they replace or extend; to be set in the balancing session.
   wave  (II): stomp lands at `land` (the anchor's strike of the Hard sweep too), the wave reaches the Watcher at `hit` (= old stomp), the beam falls twice,
               `fall1` / `fall2` after the wave (= old stones .8 / 1.15), next attack `after` later (= old stomp 1.6);
   dwave (II, rage): second, bigger wave `gap` after the first (chain spacing .4 + margin); the beam falls after it;
   kwave (III, form I): the King's wave crosses the reef like the beam (= sweep: `ts` .95, `D` 1.6, `after` .35); hold;
   tide  (III, form I, rage): the wave, then as it ebbs two reef spikes (taps) `spike1` / `spike2` after it (= spike .8,
               second +.35), `gap` between their tells, next attack `after` later (= spike 1.15);
   storm (III, form II, rage): `n` rings fired in turn from the two side lanterns, every `gap` (= ring .34), each `tl` /
               `ti` (= ring .5 / .95); then the trap bell, `trapGap` later: hovers until `trapTl`, presses from `trapTa` to
               `trapTb` (hold; = trap .75 / 1.3, +.5 held), next attack `after` later;
   echo  (I, rage): after the last orb of the echo, the two reflections shatter one by one, the first `break1` after it,
               the next ones `VX.gap` s apart (the minimum between two real impacts), each sending shards (= shard rain .42 / .95). */
/* Hollow Voice balancing (phase I), per difficulty (Hard = Normal values unless stated). Seconds, NOT scaled by f.
   gap    minimum between two REAL impacts, all spells together (orb, shard, wail); enforced for every pattern in P2;
   volley: sizes now in SP.volley (refonte of 6 Nov); rain number of shards of a shard rain;
   echoOrbs / echoShards  orbs fired and shards dropped by each echo during the echo rage;
   dance  final assault (mirror dance): number of mirrors, fragments per mirror (Easy 1, Normal and Hard 2 in all);
   pe     permanent echo (Hard only): all fight long, fires one orb `lag` s after the end of each spell (a wail of its own instead of the orb
         after a wail), never within `wail` s of a wail of the Voice; shifted by the gap, never dropped */
/* grand spell « Le Cri » (1st rage of the Voice, every difficulty; maquette c2-grands-sorts-fx SC.p1): four shouts, each one a single dodge: her, a reflection, the other reflection, her again (bigger).
   Seconds, multiplied by f like the other spells (the Normal's rhythm, same in every difficulty); the maquette's durations are indicative: the dodge windows, the recovery and the gap between impacts
   are the game's (spaceImpacts). cris = [who (0 the Voice, 1-2 reflections), start of the breath in, shout] from the start of the spell; the blow lands `fly` s after the shout;
   hush = silence before the shout (the body is full, nothing moves); end = pause after the last blow.
   After the 4th blow the echoes take place in a circle round the Watcher and converge in one wave, as at the end of the Echoes rage (VOICE_FX.finish): a 5th dodge. */
const CRI={cris:[[0,0,1.45],[1,2.2,3.35],[2,3.8,4.95],[0,5.6,7.25]],fly:.55,hush:.22,end:.4};   // the first breath starts right after the roar (the maquette's 1 s of waiting is dropped)
/* grand spell « Lame de fond » (1st rage of the Elder, every difficulty; maquette c2-grands-sorts-fx SC.p2): three blocks, no anchor. He brings the fist back, strikes the hull behind him, the hull cracks, a wave
   leaves the crack (block 1); second blow, bigger: a great blade of water carrying a plank (block 2), the plank is thrown at the Watcher (block 3). Seconds from the start of the spell, x f like the other spells
   (the Normal's rhythm, the same in every difficulty); the maquette's durations are indicative, the blocking windows, the recovery and the floor between spells are the game's.
   t0 = start of the gesture of each block (what the cue of the series reads), ti = impact (the maquette's `hits`), len = the whole picture (the crack closes at 9.2 -> 9.9, the rain stops at 10),
   after = pause after the last block. The three blocks are 1 s apart at least (the last two: 1 s, as in the maquette). */
const LAME={t0:[.7,3.5,6.8],ti:[3.2,6.8,7.8],len:10,after:.8,tail:.9,   // tail: how long the last block stays in the list after its impact (the picture lasts after it)
  /* extra elements by difficulty (the number of elements of a spell, not its rhythm): plank1 = Hard, a plank is carried by the 1st wave too (thrown at `throw`, lands at `ti`);
     chain1 = a chain falls from the ceiling after the 1st wave and its plank (Hard), impact at that time; chain2 = after the 2nd wave and its plank, `chain2` s after the plank (Normal, Hard);
     o = Hard: the 2nd blow comes `o` s later, to leave room for the plank and the chain of the 1st wave (the whole 2nd blow is moved) */
  o:{easy:0,normal:0,hard:0},plank1:{},chain1:{hard:5.6},chain2:{normal:1.3,hard:1.3}};
const VX={
  gap:{easy:.75,normal:.75,hard:.75},   // the Normal's floor in every difficulty (decision of 19 Dec 2026)
  rain:{easy:2,normal:3,hard:3},
  echoOrbs:{easy:1,normal:2,hard:2},
  echoShards:{easy:1,normal:2,hard:2},
  pe:{lag:.7,wail:.25},
  dance:{mirrors:{easy:1,normal:2,hard:2},frag:1,n:{easy:3,normal:5,hard:5},ill:{easy:2,normal:2,hard:2}}   // final assault: mirrors the volley leaves by, fragments per exploding mirror, orbs and illusions of its volley (unchanged by the refonte)
};
const vdk=()=>S.d.hard?'hard':S.dk==='easy'?'easy':'normal';
/* internal rhythm of every attack (gaps between strikes, tells, chains): always the Normal's, in real seconds, whatever the difficulty
   and the same before and after the rage (rule of Ember Bridge, CLAUDE.md « Difficulté et chapitres »). sp = speed of that rhythm (1);
   rage = per-boss rage accelerator, by phase id (1 Elder, 2 Voice, 3 Lighthouse); 1 = no effect, nobody uses another value today:
   any other value must be listed in docs/decisions. Never read the difficulty speed here. */
const RHY={sp:1,rage:{1:1,2:1,3:1}};
const SP={
  wave:{land:.55,hit:1.05,fall1:.8,fall2:1.15,after:1.6},
  dwave:{gap:.55},
  /* Rust Elder (II), refonte du 5 novembre (docs/decisions/2026-11-05-ch2-ancien-sorts.md), all PROVISIONAL, x f (Normal's rhythm; Hard = Normal's seconds, f = 1 outside Voice):
     harpoon: flies `fly` (= old hpOut) and pierces the Watcher (block 1), sticks in the wood `stick` (Kevin: 1 s), is recalled tearing
               out a plank that arrives diagonally: first impact `pl1` after the recall, second `gap` later (= rafter gap), the hand
               takes the harpoon back in `back`, next attack `after` later (= old .8);
     floor:   minimum gap (absolute seconds) between the real impacts of two different spells (a combo's spells included); a spell built as a
               series (chain, harpoon + plank, wave + beam, sweep combo, glas) keeps its own rhythm inside; a gap that is too short is pushed
               back (whole spell), never dropped. rest: Hard, extra pause before the series that follows a combo;
     sweep:   one fluid combo of the anchor (no return to rest between strikes): the first impact `ts` after the start (= old sweep
               .72), then one impact every d[i] s (Easy 2 strikes, Normal 3, Hard 4; in Hard the last one smashes the ground and
               sends a water wave, counted in the series). A gap >= `long` is a delay: the anchor is held up, trembling, then falls.
               Next attack `after` after the last impact;
     rust (rage 1): he strikes the hull (`strike`), the cloud grows for `grow` and stays until the ship collapses, `pause`, then a sweep;
     glas (final assault): the head bell rings `bell` after the start, `n` echoes leave it `gap` apart, each reaches the Watcher `hit`
               after leaving (= old toll 1.0), next attack `after` later; `chain` = the falling chain between two glas (one block);
               `need` = glas to counter before the Finish (total count, not a series);
     finish: `strikes` resonance strikes from `first`, `step` apart, the Elder falls `hit` after the last, `tail` of calm after. */
  harpoon:{fly:1.1,stick:HARPOON_FX.stick,pl1:.75,gap:HARPOON_FX.gap,back:.9,after:.8},   // stick -25 % and gap +.15 s: readability pass of 6 Nov (HARPOON_FX, 34-p2-boss.js)
  sweep:{d:{easy:[.85],normal:[.6,.95],hard:[.6,.95,.85]},long:.7,ts:.72,after:.5},
  floor:{easy:.75,normal:.75,hard:.75},   // minimum between two real impacts of different spells (s, NOT x f), like VX.gap of the Voice
  rust:{strike:.7,grow:1.4,pause:.4},
  glas:{n:2,bell:.55,gap:.5,hit:1,after:.8,chain:1.1,need:{easy:3,normal:4,hard:5}},
  finish:{strikes:4,first:.6,step:.8,hold:.35,hit:.3,tail:.4},   // hold: extra breath before the last resonance (visual: it and the fall come 0.35 s later)
  kwave:{ts:.95,D:1.6,after:.35},
  tide:{spike1:.8,spike2:1.15,gap:.35,after:1.15},
  storm:{n:4,gap:.5,tl:.5,ti:.95,trapGap:.4,trapTl:.75,trapTa:1.3,trapTb:1.8,after:.7},
  echo:{break1:.2,tl:.42,ti:.95},
  /* wail (I): the tear wave crosses the Watcher (from the right); `lag` s after it, an Illusion appears on the left (`ill`) and
     throws a second wave the other way, then vanishes; the next attack starts `after` s before the second
     impact. Both waves are real impacts, spaced by VX.gap like every other. Per wave: `tl` s of cast, then a run of r1 (Voice) /
     r2 (Illusion) s x `run` (the wave is a little faster: x.85). Drawing: at `ti` the leading edge of the wave (`edge` px ahead of
     its centre) touches the Watcher's body (`reach` px from HX, the real hit point), without moving the hitbox or `ti`.
     The permanent echo throws the same wave from its own hand (`pe`, fired like its orb).
     mirror (I): a mirror of the hall (one of the floating shards) explodes into fragments that fly for `fly` s (wandering, then
     settling) before darting at the Watcher; dance (I, final assault): the volley goes through the mirrors, orbs leave the mirror
     after `split` of their flight, `settle` s after the last orb the mirrors explode */
  wail:{lag:.1,tl:.8,r1:1.1,r2:.9,run:.85,after:.6,edge:22,reach:30,ill:{x:62,y:293}},
  /* rain (I): the mirror bursts, its fragments are thrown across the hall for `fly` s (1.5 x .85: a little quicker), changing direction
     `turns` [min, max] times at random spots of `area`, then settle above the mirror and dart one after the other in random order.
     Same for the mirror dance (final assault). draw = drawing scale of the fragments (phone). */
  mirror:{fly:1.275,size:15,draw:1.3,turns:[2,3],area:{x0:50,x1:W-50,y0:50,y1:GY-40}},
  dance:{split:.45,settle:.6},
  /* ---- Hollow Voice refonte (6 Nov 2026, docs/decisions/2026-11-06-voix-refonte.md). ALL PROVISIONAL. Seconds, never scaled by a
     speed of the boss (VOICE_SPEED stays 1); the real impacts keep VX.gap whatever happens here (a gap too short shifts an impact).
     orb    three flights (tl -> ti) per type: slow / normal (= the old flight) / fast, the charge at the face (`charge`) is the same;
            `w` = draw weights of a volley's orbs (the type is independent of real / illusory); col / halo / spark = halo of the charge
            at the face (colour, size, crackling sparks), fx = crackle note (04-sfx.js, 64-music.js);
     volley size, constant (no stage): n orbs [min, max], ill illusions; never more than `maxRun` illusions in a row, at least one real;
            cad = pauses (s) between two shots, one row drawn per volley (tight pair then delay, speeding up then pause...), tail after it;
     tear   drawing only: where tears are born on the face (eyes, mouth), seconds of the run down the face (`run`) and of the fall
            (`drop`) in the share of the cast, `fall` = x of the fall point from the face centre (the wave leaves it);
     room   the hall closes in: the shard that cracks (rage 1) / goes out (final assault), `crack` s then `fade` s; the one the dance breaks
            (`breakFade`); `trace` = opacity of the pale trace the rage echoes leave;
     pres   the reflection of the Voice in the water stretches towards the Watcher's feet: length (px) per stage (0, rage 1, rage 2 / final), `ease` = speed;
     reply  answers of the responding clone (see ECHO_REPLY below);
     rageEcho  final assault: an extra clone fires `n` real orbs without a warning, at `at` s after the start, `tell` s of charge. */
  orb:{charge:.45,
    type:{slow:{fly:1.06,col:'rgba(120,150,255,.95)',halo:1.25,spark:3,fx:'orbSlow'},
      normal:{fly:.85,col:'rgba(176,124,255,.95)',halo:1,spark:0,fx:'orbNorm'},
      fast:{fly:.64,col:'rgba(255,150,225,.95)',halo:.8,spark:8,fx:'orbFast'}},
    w:{slow:.3,normal:.4,fast:.3}},
  volley:{size:{easy:{n:[3,3],ill:1},normal:{n:[4,6],ill:2},hard:{n:[4,6],ill:2}},maxRun:2,tail:.9,
    cad:[[.22,.95,.3,.8,.5],[.62,.46,.32,1,.3],[.44,.44,.44,.44,.44],[.3,.3,1.05,.3,.9]]},
  tear:{src:[[-9,6],[9,4],[0,22]],run:.42,drop:.38,fall:{voice:-20,pe:-20,rp:-20,ill:20}},
  room:{crack:1.2,fade:1,breakFade:.25,trace:.09},
  pres:{len:[0,180,360],ease:1.6},
  rageEcho:{easy:null,normal:{n:2},hard:{n:2},at:[1,2.6,4.2],tell:.2},
  /* ECHO_REPLY: the responding clone (Normal and Hard; none in Easy), per spell and difficulty. rage = rage count from which it answers
     (Normal 1, Hard 0), delay = s after the end of the spell (the last release; after the last fall for the rain), drawn at random.
     volley: replays the last real orb (same type), from the other side of the face, never illusory;
     wail:   `tl` of cast, then a run of `run` s from farther away (wailEcho);
     rain:   one mirror fragment answers late: wanders `fly` s, `tw` of glow, darts `dart` s.
     Hard: the permanent echo answers first, the clone after it (at least VX.gap later); never during a wail of the Voice. */
  reply:{volley:{easy:null,normal:{rage:1,delay:[.7,1]},hard:{rage:1,delay:[.7,1]}},
    wail:{easy:null,normal:{rage:1,delay:[.7,1]},hard:{rage:1,delay:[.7,1]},tl:.8,run:1.4},
    rain:{easy:null,normal:{rage:1,delay:[.7,1]},hard:{rage:1,delay:[.7,1]},fly:.6,tw:.42,dart:.53}}
};
const ECHO_REPLY=SP.reply;
/* the mirrors of the hall are the floating shards of the background (SHARDS): n distinct ones, in the right-hand half of the hall */
function mirrorPick(n,x0,x1){
  x0=x0==null?HX+160:x0;x1=x1==null?880:x1;
  // never a mirror of the dance behind the clone of the final assault: its body must read against a clear background
  const clear=i=>!behindClone(SHARDS[i].x,SHARDS[i].y);
  let c=SHARDS.map((m,i)=>i).filter(i=>clear(i)&&SHARDS[i].x>x0&&SHARDS[i].x<x1&&SHARDS[i].y<330&&!(S.shardGone&&S.shardGone[i]>gt)&&!roomOff(i));
  if(c.length<n)c=SHARDS.map((m,i)=>i).filter(i=>clear(i)&&!roomOff(i));
  if(c.length<n)c=SHARDS.map((m,i)=>i).filter(i=>!roomOff(i));
  return c.sort(()=>Math.random()-.5).slice(0,n)}
function spawn(){
  const d=S.d,id=S.phase,f2=id===3&&S.form===2,gen=f2?P3b:[P1,P2,P3][id-1];
  /* as in Ember Bridge (a fury restarts while the Colossus's HP are still at its threshold): a rage whose counter failed
     (HP not lower than when the roar began) starts again at every attack; once the boss is hit, normal attacks resume until the
     next threshold. Thresholds already passed never restart. The final assault restarts until the boss falls (LB.rageState, shared). */
  const hasFinal=true,n=LB.rageState.check(S,rageAt(),hasFinal);
  if(n){S.angerShown=true;S.roarT=gt;S.roarD=LB.rageState.dur(n);S.nextAt=gt+S.roarD;S.shake=10;rageBanner(n);rageCry(n);return}
  S.frz=null;S.frzOff=null;   // the pieces of the last volley are gone
  const go=l=>{const q=sched(l);q.spell=l.spell;q.side=l.side;q.ri=l.ri;q.rage=l.rage;return q};   // the spell shown by the riposte (set by P2)
  const stage=S.rageN?1:0,f=1/(RHY.sp*(id===2?VOICE_SPEED:1)*(stage?RHY.rage[id]:1));   // inside rhythm = Normal's, in real seconds, same before and after the rage, whatever the difficulty
  if(S.rageNext&&!S.finalDone){const r=S.rageNext;S.rageNext=0;const q=go(gen(stage,f,gt+.25,false,r));q.rage=q.rage||r;return}   // the counter of a rage gets the long charge (R_CNT.rage)
  if(!S.finalDone&&LB.rageState.isFinal(S,hasFinal)){
    S.finalDone=true;S.angerShown=true;S.roarT=gt;S.roarD=LB.BOSS_RULES.rageDur2;S.shake=10;rageCry(9);
    banner(_('Final assault','Dernier assaut'),id===3&&!f2?'':[null,_('Funeral toll','Glas funèbre'),_('Chorus of reflections','Chœur des reflets'),_('Implosion','Implosion')][id]);
    go(gen(1,f,gt+1.6,true)).fin=1;return}
  go(gen(stage,f,gt+.25));
}
/* ---- Phase I · the Hollow Voice ---- */
/* random spots of the hall a fragment is thrown to before it settles (rain, dance, the clone's answer) */
function scatterWay(){const M=SP.mirror,A=M.area,nW=M.turns[0]+Math.floor(Math.random()*(M.turns[1]-M.turns[0]+1)),w=[];
    while(w.length<nW){let q;for(let i=0;i<8;i++){q={x:A.x0+Math.random()*(A.x1-A.x0),y:A.y0+Math.random()*(A.y1-A.y0)};const p=w[w.length-1];if(!p||Math.hypot(q.x-p.x,q.y-p.y)>200)break}w.push(q)}return w}
function P2(stage,f,b,final,rage){
  const T=[],K=vdk(),gap=rage===2&&K==='hard'?Math.max(VX.gap[K],lateGap()):VX.gap[K],casts=[],O=SP.orb;let t=b;   // Hard, rage 2 (the Echoes): the floor between impacts covers the whole recovery after a late press
  const cast=(kind,fn)=>(...a)=>{const n=T.length;fn(...a);casts.push({kind,ths:T.slice(n)})};
  // an orb: charge at the face, then its flight (by type: SP.orb); `ty` only for the orbs of a volley (and the answers that replay them); step = pause before the next shot
  const orb=(real,src,vsi,ty,step)=>{const tl=t+O.charge*f;T.push({k:'orb',t0:t,tl,ti:tl+O.type[ty||'normal'].fly*f,real,src:src||0,vsi,ty});t+=(step==null?.44:step)*f};
  const orbTy=()=>{const w=O.w;let r=Math.random()*(w.slow+w.normal+w.fast);return(r-=w.slow)<0?'slow':(r-=w.normal)<0?'normal':'fast'};
  // which orbs of a volley are illusions: at random, at least one real, never more than `maxRun` in a row (in the order of fire)
  const fakeSet=(n,ill,maxRun)=>{ill=Math.min(ill,n-1);
    for(let k=0;k<60;k++){const s=new Set();while(s.size<ill)s.add(Math.floor(Math.random()*n));let run=0,ok=true;for(let i=0;i<n;i++){run=s.has(i)?run+1:0;if(run>maxRun)ok=false}if(ok)return s}
    return new Set([...Array(ill).keys()].map(i=>i*2).filter(i=>i<n-1))};
  // volley: constant size (SP.volley), orbs of random types, irregular cadence (one row of pauses drawn per volley)
  const volley=cast('volley',()=>{const Z=SP.volley,V=Z.size[K],n=V.n[0]+Math.floor(Math.random()*(V.n[1]-V.n[0]+1)),fake=fakeSet(n,V.ill,Z.maxRun),cad=Z.cad[Math.floor(Math.random()*Z.cad.length)];
    for(let i=0;i<n;i++)orb(!fake.has(i),0,undefined,orbTy(),i<n-1?cad[i]:0);t+=Z.tail*f});
  // the clones' shots come in random order (all sources mixed), each one real or illusory at random, at least one real per echo
  const echo=()=>{const n=VX.echoOrbs[K],sh=[];for(let s=0;s<3;s++)for(let k=0;k<n;k++)sh.push(s);sh.sort(()=>Math.random()-.5);const rl=sh.map(()=>Math.random()<.5),any=Math.floor(Math.random()*sh.length);rl[any]=true;sh.forEach((s,i)=>{orb(rl[i],s);if(i%n===n-1)t+=.1*f});t+=.9*f};
  // rage: the echo, then the two reflections shatter one by one, each dropping its shards at the Watcher (spaced by `gap`)
  const echoR=cast('echo',()=>{const E=SP.echo,nS=VX.echoShards[K];echo();const last=T[T.length-1].ti;let end=last;
    [1,2].forEach((src,j)=>{for(let k=0;k<nS;k++){const s=last+E.break1*f+(j*nS+k)*gap;T.push({k:'shard',t0:s,tl:s+E.tl*f,ti:s+E.ti*f,from:src});end=Math.max(end,s+E.ti*f)}});
    // finish: silence, the echoes take place in a circle round the Watcher, then converge in one wave (Hard: a double crown); one dodge dissolves it
    const Z=VOICE_FX.finish,c0=end+Z.silence*f;T.push({k:'cwave',t0:c0,tl:c0+Z.form*f,ti:c0+(Z.form+Z.conv)*f,real:true,dbl:K==='hard'?1:0});
    t=Math.max(t,c0+(Z.form+Z.conv+Z.after)*f)});
  // rage 1: the Cry. Four real shouts, one dodge each, then the echoes' circle (one more dodge; Hard: the permanent echo answers after it, as after every spell)
  const criR=cast('cri',()=>{const C=CRI,Z=VOICE_FX.finish;C.cris.forEach(([w,a,h],i)=>{T.push({k:'cri',w,n:i,big:i===C.cris.length-1?1:0,t0:t+a*f,tl:t+h*f,ti:t+(h+C.fly)*f,real:true})});
    const end=t+(C.cris[C.cris.length-1][2]+C.fly)*f,c0=end+Z.silence*f;T.push({k:'cwave',t0:c0,tl:c0+Z.form*f,ti:c0+(Z.form+Z.conv)*f,real:true,dbl:K==='hard'?1:0});t=Math.max(t,c0+(Z.form+Z.conv+Z.after)*f)});
  // wail: a wave crosses the Watcher, then an Illusion on the left throws a second one the other way (two real impacts)
  const wail=cast('wail',()=>{const Wl=SP.wail,t1=t+(Wl.tl+Wl.r1*Wl.run)*f,t2=t1+Wl.lag*f,i2=t2+(Wl.tl+Wl.r2*Wl.run)*f;
    T.push({k:'wail',t0:t,tl:t+Wl.tl*f,ti:t1,real:true});
    T.push({k:'wail',ill:1,t0:t2,tl:t2+Wl.tl*f,ti:i2,real:true});t=i2-Wl.after*f});
  // a mirror of the hall explodes into n fragments: they fly (SP.mirror.fly), settle, then dart one after the other
  const scatter=scatterWay;
  // arrival order of the fragments at random (slot times in order, handed out to the fragments in a shuffled order)
  const shatter=(si,n,gaps,off,dn)=>{const M=SP.mirror,fd=M.fly*f,ord=[...Array(n).keys()].sort(()=>Math.random()-.5),sl=[];let s=t+fd+(off||0);
    for(let k=0;k<n;k++){if(k)s+=gaps();sl.push(s)}
    for(let k=0;k<n;k++){const a=sl[ord[k]];T.push({k:'shard',fly:1,dn:dn?1:0,si,fi:k,fn:n,fd,way:scatter(),tw:.42*f,t0:t,tl:a+.42*f,ti:a+.95*f})}
    return s};
  const rain=cast('rain',()=>{const G=RAIN[S.d.m<1?'hard':'normal'],n0=T.length;const s=shatter(mirrorPick(1)[0],VX.rain[K],()=>G[0]+Math.random()*(G[1]-G[0]));T.slice(n0).forEach(x=>x.fa=1);t=s+1.3*f});   // maquette: the fragments come out of the mirror-face of the Voice (fa), not out of a mirror of the hall
  // final assault, mirror dance: a volley goes through the mirrors (orbs leave by 1 mirror in Easy, 2 in Normal and Hard), then
  // each mirror explodes into its fragments; real and illusory orbs as in a volley, gaps by spaceImpacts
  const dance=cast('dance',()=>{const D=VX.dance,nm=D.mirrors[K],ms=mirrorPick(nm),n=D.n[K],ill=Math.min(D.ill[K],n-1),fake=new Set();
    while(fake.size<ill)fake.add(1+Math.floor(Math.random()*(n-1)));
    const ord=[...Array(n).keys()].sort(()=>Math.random()-.5);
    for(let i=0;i<n;i++)orb(!fake.has(i),0,ms[ord[i]%ms.length]);
    t+=SP.dance.settle*f;let end=t;
    ms.forEach((si,j)=>{end=Math.max(end,shatter(si,D.frag,()=>gap,j*gap,1))});t=end+1.3*f;
    const fx=T.find(x=>x.k==='shard'&&x.fly&&x.fi===0);if(fx)fx.rb=1});   // the first mirror to explode breaks one more mirror of the hall (roomBreak)
  // final assault: an extra clone, visible all along, fires real orbs without a warning (SP.rageEcho; none in Easy)
  const rageEcho=()=>{const R=SP.rageEcho,c=R[K];if(!c)return;for(let k=0;k<c.n;k++){const s=b+R.at[k%R.at.length],tl=s+R.tell*f;T.push({k:'orb',t0:s,tl,ti:tl+O.type.normal.fly*f,real:true,src:5,re:1})}};
  if(rage===1)criR();
  else if(rage)echoR();
  else if(final){dance();rageEcho()}
  else{
    const p0=[volley,volley,wail,volley,()=>{wail();volley()},rain];
    const p1=[volley,volley,()=>{volley();wail()},()=>{rain();wail()},()=>{volley();rain()},()=>{wail();volley()},rain,()=>{rain();volley()}];
    pick(K==='easy'?[volley,wail,rain]:stage?p1:p0)();   // Easy: one spell per series (decision of 19 Dec 2026)
    // the echo only comes during the rages, never in this rotation
  }
  // Hard: the permanent echo fires one orb after each spell, rages and final assault included
  if(K==='hard')spacePE(T,casts,f,gap);
  if(!rage&&!final)spaceReplies(T,casts,f,gap,stage,K);
  spaceImpacts(T,gap);
  {const dn=T.filter(x=>x.k==='orb'&&x.vsi!=null);if(dn.length){const d0=Math.min(...dn.map(x=>x.tl))-1.6;dn.forEach(x=>x.d0=d0)}}   // mirror dance: its gesture (24-p1-boss.js) is laid on the first release
  // the spell the riposte shows: the echo rage (its own counter), a wail, a rain of fragments, otherwise a volley (dance included)
  T.spell=rage===1?'cri':rage?'echo':T.some(x=>x.k==='wail')?'wail':T.some(x=>x.k==='shard'&&x.fly&&!x.dn)?'rain':T.some(x=>x.vsi!=null)?'dance':'volley';
  return T;
}
const isRealImpact=x=>x.k==='shard'||x.k==='wail'||x.k==='cri'||x.k==='cwave'||x.k==='back'||(x.k==='orb'&&x.real);
const isImpact=x=>x.k==='shard'||x.k==='wail'||x.k==='cri'||x.k==='cwave'||x.k==='back'||x.k==='orb';
/* pushes every impact back so that two real ones (and the first one after the previous pattern) are never closer than `gap` s;
   each real impact is noted by noteImpact (S.gapLog = gaps between consecutive real impacts, all sources, read by the ch2-bot run) */
function spaceImpacts(T,gap){
  T.sort((a,b)=>a.ti-b.ti);
  const win=voiceWin();   // illusions and returns: the same rule, with the dodge window (VOICE_FX.margin)
  let prevR=-99,prevA=-99,d=0;
  for(const x of S.threats)if(isImpact(x)&&x.ti!=null){prevA=Math.max(prevA,x.ti);if(isRealImpact(x))prevR=Math.max(prevR,x.ti)}
  for(const x of T){
    if(d){x.t0+=d;x.tl+=d;x.ti+=d}
    if(!isImpact(x))continue;
    const re=isRealImpact(x),e=Math.max(0,(re?gap-(x.ti-prevR):0),win-(x.ti-prevA));
    if(e>0){x.t0+=e;x.tl+=e;x.ti+=e;d+=e}
    prevA=x.ti;if(re){prevR=x.ti;noteImpact(x.ti)}}}
/* records a real impact time in sorted order and logs the gap to each neighbour (S.gapLog, one value per new adjacent pair) */
function noteImpact(ti){
  const L=S.impTi||(S.impTi=[]),G=S.gapLog||(S.gapLog=[]);
  let i=0;while(i<L.length&&L[i]<ti)i++;
  L.splice(i,0,ti);
  if(i>0)G.push(ti-L[i-1]);
  if(i<L.length-1)G.push(L[i+1]-ti)}
function spacePE(T,casts,f,gap){
  const reals=()=>T.filter(isRealImpact),P=VX.pe,O2=SP.orb;
  for(const c of casts){
    if(!c.ths.length)continue;   // every spell
    const wl=c.ths.some(x=>x.k==='wail'),Wl=SP.wail,voice=()=>T.filter(x=>x.k==='wail'&&!x.pe);
    // the orb of the echo and the clone's (which replays the last real orb of a volley) are of different types: normal, unless that is the clone's
    const lastO=c.ths.filter(x=>x.k==='orb'&&x.real&&x.ty).sort((a,b)=>a.t0-b.t0).pop(),rr=ECHO_REPLY.volley.hard,pty=lastO&&lastO.ty==='normal'?'slow':'normal';
    let t0=Math.max(...c.ths.map(x=>x.tl))+P.lag,th;
    for(let i=0;i<300;i++,t0+=.1){   // too close to a real impact or inside a wail of the Voice: shifted later, never dropped
      // after a wail the echo throws its own wail instead of its orb (same wave, from its hand); otherwise its orb
      th=wl?{k:'wail',pe:1,t0,tl:t0+Wl.tl*f,ti:t0+(Wl.tl+Wl.r1*Wl.run)*f,real:true}:{k:'orb',t0,tl:t0+O2.charge*f,ti:t0+O2.charge*f+O2.type[pty].fly*f,real:true,src:3,pe:1,ty:pty};
      if(!reals().some(r=>Math.abs(r.ti-th.ti)<gap)&&!voice().some(w=>th.tl<w.ti+P.wail&&th.ti>w.tl-P.wail))break}
    T.push(th);c.pe=th}}
/* the responding clone (ECHO_REPLY): after a spell that receives an answer, in Normal (after rage 1) and Hard (always), the clone answers
   0.7 to 1.0 s later: volley -> replays the last real orb from the other side of the face; wail -> a farther wail (wailEcho); rain -> a mirror
   fragment answers late. Real impacts: VX.gap from every other (Hard: from the echo's answer first, then the clone's), never inside a wail of
   the Voice; too close = shifted later, never dropped. */
function spaceReplies(T,casts,f,gap,stage,K){
  const R=ECHO_REPLY,P=VX.pe,O=SP.orb,Wl=SP.wail,reals=()=>T.filter(isRealImpact),voice=()=>T.filter(x=>x.k==='wail'&&!x.pe&&!x.rp);
  for(const c of casts){
    const cf=R[c.kind]&&R[c.kind][K];if(!cf||stage<cf.rage||!c.ths.length)continue;
    const dl=cf.delay[0]+Math.random()*(cf.delay[1]-cf.delay[0]),endTl=Math.max(...c.ths.map(x=>x.tl));let mk;
    if(c.kind==='volley'){const last=c.ths.filter(x=>x.k==='orb'&&x.real).sort((a,b)=>a.t0-b.t0).pop();if(!last)continue;
      mk=sh=>{const t0=endTl+dl+sh,tl=t0+O.charge*f;return{k:'orb',t0,tl,ti:tl+O.type[last.ty||'normal'].fly*f,real:true,src:4,rp:1,ty:last.ty}}}
    else if(c.kind==='wail')mk=sh=>{const t0=endTl+dl+sh;return{k:'wail',rp:1,t0,tl:t0+R.wail.tl*f,ti:t0+(R.wail.tl+R.wail.run)*f,real:true}};
    else if(c.kind==='rain'){const sh0=c.ths.find(x=>x.k==='shard'&&x.fly);if(!sh0)continue;const Z=R.rain,lastTi=Math.max(...c.ths.filter(x=>x.k==='shard').map(x=>x.ti));
      mk=sh=>{const ti=lastTi+dl+sh,tl=ti-Z.dart*f,a=tl-Z.tw*f,fd=Z.fly*f;return{k:'shard',fly:1,dn:0,rp:1,bk0:1,fa:1,si:sh0.si,fi:0,fn:1,fd,way:scatterWay(),tw:Z.tw*f,t0:a-fd,tl,ti}}}
    else continue;
    let th;
    for(let i=0;i<300;i++){th=mk(i*.1);
      if(!reals().some(r=>Math.abs(r.ti-th.ti)<gap)&&!voice().some(w=>th.t0<w.ti+P.wail&&th.ti>w.t0-P.wail)&&(!c.pe||th.ti>=c.pe.ti+gap))break}
    T.push(th)}}/* a dodge aimed at a reflection: no extra recovery; the reflection turns round behind the Watcher, becomes solid and
   comes back as a real attack once he can dodge again (action + recovery + DG.backWin). Dodging a reflection is not a fault:
   the series stays clean unless the Watcher takes the returning blow (the 'hit' branches of update() set pat.ok=false) */
function fooled(th){LB.feats.spoil('fooled');th.done=true;th.res='fooled';th.okT=gt;S.foolT=gt;play('fool');say(_('You dodged a reflection.','Tu as esquivé un reflet.'));
  S.pl.fr=1;   // the recovery after this action is halved (plStep)
  S.dodgeFlash=gt;const c=PT(),nt={k:'back',t0:gt,tl:gt+VOICE_FX.ring.t,ti:gt+c.act+c.rec*DG.foolRec+DG.backWin,real:true,pat:th.pat};th.pat.ths.push(nt);S.threats.push(nt);
  // the returning reflection is a real impact like the others: never closer than VX.gap to one still to come (pushed back, never dropped)
  {const g=VX.gap[vdk()],w=voiceWin();for(let i=0;i<200&&S.threats.some(o=>o!==nt&&!o.done&&!o.hold&&o.ti!=null&&Math.abs(o.ti-nt.ti)<(o.real===false?w:g));i++)nt.ti+=.05}
  noteImpact(nt.ti);say(_('The reflection comes back.','Le reflet revient.'))}
/* a fragment of an exploding mirror: leaves the mirror, wanders (shrinking wobble) then settles at its own spot above it */
function fragPos(th,at){
  const m=th.fa?faceMirror():shardPos(th.si),k=clamp((at-th.t0)/th.fd,0,1),hx=m.x+(th.fi-(th.fn-1)/2)*46,hy=m.y-34+(th.fi%2)*18,e=eout(k),w=60*(1-k)*Math.min(1,k*6);
  if(th.way){   // rain: thrown from the mirror to random spots of the hall (a burst, slowing, then a new direction), then home
    const Q=th.fa?[m,...th.way]:[m,...th.way,{x:hx,y:hy}],L=Q.length-1,u=Math.min(k*L,L-1e-6),i=Math.floor(u),q=eout(u-i),j=10*Math.min(1,k*6)*(1-k);
    return{x:lerp(Q[i].x,Q[i+1].x,q)+Math.sin(rt*9+th.fi*2.1)*j+(k>=1?Math.sin(rt*1.7+th.fi)*3:0),y:lerp(Q[i].y,Q[i+1].y,q)+Math.cos(rt*8+th.fi*1.3)*j*.8+(k>=1?Math.cos(rt*1.3+th.fi)*3:0)}}
  return{x:lerp(m.x,hx,e)+Math.sin(rt*6+th.fi*2.1)*w+(k>=1?Math.sin(rt*1.7+th.fi)*3:0),y:lerp(m.y,hy,e)+Math.cos(rt*5+th.fi*1.3)*w*.8+(k>=1?Math.cos(rt*1.3+th.fi)*3:0)}}
/* the mirror-face of the Voice (maquette: the rain of shards is born there) */
function faceMirror(){const p=voicePos(0);return{x:p.x,y:p.y-96,s:24}}
function shardPos(si){const s=SHARDS[si];return{x:s.x+Math.sin(rt*.4+s.o)*12,y:s.y+Math.cos(rt*.5+s.o)*8,s:s.s}}
/* where a wail comes from: the face (fx, fy) and the point where the tears fall into the water (x0, where the wave leaves) */
function wailSrc(th){const Z=SP.tear.fall;
  if(th.ill){const I=SP.wail.ill;return{fx:I.x,fy:I.y+Math.sin(rt*1.6)*8-96*VK[1],x0:I.x+Z.ill,a:.6}}
  const i=th.rp?4:th.pe?3:0,p=voicePos(i);return{fx:p.x,fy:p.y-96,x0:p.x+Z[th.rp?'rp':th.pe?'pe':'voice'],a:i?.6:1}}
/* the tears of a wail (drawing only, same times as the cast): they are born at the eyes and the mouth, run down the face and the robe, drip,
   fall into the water at the fall point (x0); the wave leaves it at `tl` */
function drawTears(th){
  const c=wailSrc(th),T0=Math.max(th.t0,th.tl-.75),f=clamp((gt-T0)/.6,0,1)*(1-clamp((gt-th.tl-.35)/.4,0,1));if(f<=0)return;
  ctx.save();ctx.globalAlpha*=c.a*f;
  // maquette (Lamentation): tear-shaped drops fall from the face into the water, swell a pool (glow + ring); the Illusion cries on the left
  const n=th.ill?8:14,fy=c.fy,H=GY-fy-6;
  for(let i=0;i<n;i++){const k=(gt*(th.ill?1.6:1.5)+i/n)%1;
    if(th.ill)tearDrop(c.fx-6+(i%2)*12,fy+k*k*H,3.5,0,1);else tearDrop(c.fx-16+(i%2)*32-k*30+(i%3)*4,fy+k*k*H,3.5+(i%3),0,1)}
  if(!th.ill){glowC(c.x0,GY,90,'150,130,255',.7);ctx.strokeStyle='rgba(220,212,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(c.x0,GY+4,70*f,12*f,0,0,Math.PI*2);ctx.stroke()}
  ctx.restore()}
/* phase I drawing kit, built once (mobile: no gradient and no canvas created per frame): glow sprites by colour, one glass shard, one tear-wave gradient */
const GLC={};
function glowC(x,y,r,rgb,a){if(a<=0||r<=0)return;let s=GLC[rgb];
  if(!s){s=GLC[rgb]=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${rgb},1)`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(0,0,64,64)}
  const o=ctx.globalAlpha;ctx.globalAlpha=o*a;ctx.drawImage(s,x-r,y-r,r*2,r*2);ctx.globalAlpha=o}
/* Mirror shards of the Voice (planche docs/planches/sorts-restants-c2.html, validated by Kevin on 19 Dec 2026; docs/decisions/2026-12-19-sorts-restants.md):
   painted glass in flat tones like the great mirror, no halo. Drawing only: no time, position or window changes. Settings: MIR_FX. */
const MIR_FX={verre:['#0e2f38','#25666c','#5fa6a4','#a6e3cc','#e4fff4'],tranche:'#06161c',voix:['#3a2a66','#7a5ab0','#c9a2ff','#f1e6ff'],
  lame:[[0,-1.3],[.44,-.22],[.22,.72],[-.06,1.05],[-.4,.3],[-.3,-.38]],          /* contour de l'éclat (pointe en haut), en unités de taille */
  unite:1.3,vrille:7,                                                           /* taille de l'éclat ; tours (rad) de vrille à la sortie du miroir */
  sillage:{long:3.1,large:.3,paillettes:3},                                      /* sillage : longueur et largeur (en tailles) */
  plonge:{dx:58,dur:.3},                                                         /* esquivé : plonge devant le Veilleur (dx depuis le point visé), en dur s (= le plouf du jeu) */
  bris:{n:14,v:230,g:420,vie:.95,miroir:[5,11]},                                 /* morceaux d'un miroir qui éclate */
  felure:[[[0,0],[6,-14],[2,-26],[9,-38]],[[0,0],[13,-3],[22,-10],[34,-8]],[[0,0],[9,11],[12,24],[20,34]],[[0,0],[-11,7],[-24,12],[-30,22]],[[0,0],[-10,-9],[-17,-22],[-28,-26]]],
  salle:{a:[.42,.16,.2,.14,.5]}};                                                 /* miroirs de la salle : alpha tranche, face, facette, reflet, liseré */
let MIR_B=[];
function mirP(P,col,k){k=k||1;ctx.fillStyle=col;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0]*k,p[1]*k):ctx.moveTo(p[0]*k,p[1]*k));ctx.closePath();ctx.fill()}
function mirL(P,col,w,k){k=k||1;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(p[0]*k,p[1]*k):ctx.moveTo(p[0]*k,p[1]*k));ctx.stroke()}
/* l'éclat, dans son repère (pointe vers -y) ; u = taille ; fil = 0..1 le tranchant s'allume (queue vers pointe) */
function mirLame(u,fil){const T=MIR_FX,L=T.lame,V=T.verre;
  mirL(L.concat([L[0]]),T.tranche,3.2,u);mirP(L.map(p=>[p[0]+.1,p[1]+.11]),T.tranche,u);mirP(L,V[2],u);
  mirP([L[0],L[5],L[4],L[3],[.03,.12]],V[3],u);mirP([L[0],L[5],[-.02,-.3]],V[4],u);                 /* facettes tournées vers la lune */
  mirP([L[1],L[2],[.05,.2]],T.voix[fil>0?1:0],u);mirP([L[2],L[3],[.03,.12],[.05,.2]],V[1],u);       /* le reflet de la Voix, la facette dans l'ombre */
  mirL([L[4],L[5],L[0]],V[4],1.2,u);
  if(fil>0){const a=L[2],b=L[1],c=L[0],q=Math.min(1,fil)*2,P=[a,q<1?[lerp(a[0],b[0],q),lerp(a[1],b[1],q)]:b];if(q>1)P.push([lerp(b[0],c[0],q-1),lerp(b[1],c[1],q-1)]);
    mirL(P,T.voix[2],2,u);mirL(P,T.voix[3],.8,u);
    if(fil>=1){const e=u*.34,g=e*.22,y=c[1]*u;mirP([[0,y-e],[g,y-g],[e,y],[g,y+g],[0,y+e],[-g,y+g],[-e,y],[-g,y-g]],T.voix[3])}}}
/* l'éclat du sort, déjà placé et tourné par le jeu (pointe vers le Veilleur) */
function mirDard(th,s){const T=MIR_FX,u=s*T.unite,parti=gt>=th.tl;
  if(th.fly&&!parti){const kf=clamp((gt-th.t0)/th.fd,0,1);ctx.rotate((1-kf)*(1-kf)*T.vrille*(th.fi%2?-1:1))}   /* sort du miroir en vrille, se pose */
  if(parti&&!(th.done&&th.res==='hit')){const Z=T.sillage,p=clamp((gt-th.tl)/(th.ti-th.tl),0,1),l=u*(1+Z.long*Math.min(1,p*1.6)),w=u*Z.large;
    mirP([[-w,u*.5],[w*.8,u*.6],[0,l]],'rgba(95,166,164,.42)');mirP([[-w*.5,u*.5],[w*.2,u*.6],[-w*.2,l*.78]],'rgba(228,255,244,.62)');
    for(let i=0;i<Z.paillettes;i++){const q=((gt*2.6+i/Z.paillettes+th.fi*.37)%1),y=u*.8+(l-u*.4)*q,x=(i%2?1:-1)*w*(1.1+q),e=2.6*(1-q);mirP([[x,y-e],[x+e*.6,y],[x,y+e],[x-e*.6,y]],'rgba(228,255,244,'+(.8*(1-q))+')')}}
  mirLame(u,parti?1:(th.vk||0))}
/* esquivé : l'éclat file et plonge dans l'eau devant le Veilleur */
function mirPlonge(th,o,tx,ty){const Z=MIR_FX.plonge;if(th.vp==null){const p=clamp((th.okT-th.tl)/(th.ti-th.tl),0,1);th.vp=[lerp(o.x,tx,ein(p)),lerp(o.y,ty,ein(p))];th.vlx=tx+Z.dx}
  const u=clamp((gt-th.okT)/Z.dur,0,1),x=lerp(th.vp[0],th.vlx,u),y=lerp(th.vp[1],GY+3,u*u);
  return{x,y,a:u<1?1:0,ang:Math.atan2((GY+3-th.vp[1])*2*u+1e-3,th.vlx-th.vp[0])}}
/* morceaux de verre d'un miroir qui éclate */
function mirCasse(x,y,n,v){let s=(x*13+y*7|0)+11;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<(n||MIR_FX.bris.n);i++)MIR_B.push({x,y,t:gt,a:r()*Math.PI*2,v:(v||MIR_FX.bris.v)*(.35+r()*.65),s:MIR_FX.bris.miroir[0]+r()*(MIR_FX.bris.miroir[1]-MIR_FX.bris.miroir[0]),w:(r()-.5)*14,c:i%4})}
function mirMorceaux(){const Z=MIR_FX.bris,V=MIR_FX.verre;MIR_B=MIR_B.filter(q=>gt-q.t<Z.vie&&gt>=q.t);
  for(const q of MIR_B){const u=gt-q.t,x=q.x+Math.cos(q.a)*q.v*u*(1-.45*u),y=q.y+Math.sin(q.a)*q.v*u*(1-.45*u)+Z.g*u*u;if(y>GY+2)continue;
    ctx.save();ctx.globalAlpha*=clamp((Z.vie-u)/.25,0,1);ctx.translate(x,y);ctx.rotate(q.a+q.w*u);const s=q.s*(1-.3*u),P=[[0,-s],[s*.55,s*.5],[-s*.5,s*.35]];
    mirP(P.map(p=>[p[0]+1,p[1]+1.2]),MIR_FX.tranche);mirP(P,q.c===3?MIR_FX.voix[1]:V[1+q.c]);mirP([P[0],P[2],[0,s*.1]],V[3]);mirL([P[2],P[0]],V[4],1);ctx.restore()}}
/* fêlures d'un miroir qui va éclater : elles courent du centre et culminent à l'éclatement */
function mirFelures(x,y,k){if(k<=0)return;const T=MIR_FX;ctx.save();ctx.translate(x,y);
  T.felure.forEach((F,i)=>{const q=clamp(k*1.25-i*.06,0,1)*(F.length-1),P=[F[0]];for(let j=1;j<F.length;j++){const w=clamp(q-(j-1),0,1);if(w<=0)break;P.push([lerp(F[j-1][0],F[j][0],w),lerp(F[j-1][1],F[j][1],w)])}
    if(P.length<2)return;mirL(P,T.tranche,3.2);mirL(P,T.voix[1],1.8);mirL(P,T.verre[4],.9);
    if(q>1.4){const a=F[1],b=F[2],w=clamp(q-1.4,0,1),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],e=[m[0]+(b[1]-a[1])*.5*w,m[1]-(b[0]-a[0])*.5*w];mirL([m,e],T.tranche,2.4);mirL([m,e],T.verre[4],.8)}});
  const e=5*k;mirP([[0,-e],[e*.7,0],[0,e],[-e*.7,0]],T.voix[2]);ctx.restore()}
/* un miroir de la salle, dans son repère (taille s) */
const MIR_FORME=[[0,-1],[.62,-.15],[.28,.8],[-.3,.62],[-.55,.05]];
function mirSalle(s){const F=MIR_FORME,A=MIR_FX.salle.a;
  mirP(F.map(p=>[p[0]+.06,p[1]+.08]),'rgba(6,22,28,'+A[0]+')',s);mirP(F,'rgba(95,166,164,'+A[1]+')',s);
  mirP([F[0],F[4],F[3],[.02,.12]],'rgba(166,227,204,'+A[2]+')',s);mirP([[-.2,-.62],[.02,-.78],[-.22,.5],[-.4,.36]],'rgba(228,255,244,'+A[3]+')',s);
  mirL([F[3],F[4],F[0]],'rgba(228,255,244,'+A[4]+')',1.2,s);mirL([F[0],F[1],F[2]],'rgba(6,22,28,.4)',1,s)}
/* le miroir traversé par la danse (ou qui va l'être) se teinte de violet : remplace le halo et l'ovale */
function mirAllume(si,m,a){if(a<=0)return;const s=SHARDS[si],F=MIR_FORME;ctx.save();ctx.globalAlpha*=a;ctx.translate(m.x,m.y);ctx.rotate(s.r+rt*s.v);
  mirP(F,'rgba(122,90,176,.55)',s.s);mirP([F[0],F[F.length-1],[.02,.1]],'rgba(201,162,255,.5)',s.s);mirL(F.concat([F[0]]),MIR_FX.voix[3],1.6,s.s);ctx.restore()}
/* an illusory orb: a thick dotted hollow ring (dark underlay so it reads on any background), no bright centre, no solid trail */
/* the orbs made threatening (decision of 1 Dec 2026, visual only, drawn over LB.drawOrb / ghostOrb: shared/ untouched, the Tutorial keeps its orb).
   thorns: `n` spikes round the orb, from r x `in` to r x `out`, turning at `spin` rad/s (x the type's speed); eye: a slit pupil that opens during the charge and stares at
   the Watcher (`open` = share of the charge when it is fully open); motion: slow start then acceleration (`ease` = exponent of the flight, >1), a tremble of `jitter` px at the start;
   wisps = ragged trail behind a real orb. An illusion keeps its hollow look: pale dotted thorns, hollow eye, no wisps (real / illusion still read as before). */
const ORB_MENACE={n:9,in:1.05,out:1.7,spin:2.6,open:.6,ease:1.45,jitter:1.6,wisps:6,spd:{slow:.7,normal:1,fast:1.5}};
function orbMenace(x,y,r,ty,ill,open,ang,al){if(al<=0)return;const Z=ORB_MENACE,OT=SP.orb.type[ty||'normal'],rg=OT.col.match(/\d+,\d+,\d+/)[0],sp=gt*Z.spin*(Z.spd[ty||'normal']||1);
  ctx.save();ctx.globalAlpha*=al;
  // the crown of thorns: dark underlay, then the type's colour (an illusion: pale, dotted)
  ctx.beginPath();for(let i=0;i<Z.n;i++){const a=sp+i/Z.n*Math.PI*2,d=Math.PI/Z.n*.55,lo=r*Z.in,hi=r*(Z.out+(i%2?-.18:0)+.06*Math.sin(gt*9+i));
    ctx.moveTo(x+Math.cos(a-d)*lo,y+Math.sin(a-d)*lo);ctx.lineTo(x+Math.cos(a)*hi,y+Math.sin(a)*hi);ctx.lineTo(x+Math.cos(a+d)*lo,y+Math.sin(a+d)*lo)}
  if(ill){ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(241,233,255,.75)';ctx.lineWidth=1.4;ctx.stroke();ctx.setLineDash([])}
  else{ctx.lineJoin='miter';ctx.strokeStyle='rgba(14,3,26,.95)';ctx.lineWidth=3.5;ctx.stroke();ctx.fillStyle=`rgba(${rg},.95)`;ctx.fill();ctx.strokeStyle='rgba(250,244,255,.8)';ctx.lineWidth=1;ctx.stroke()}
  // the eye: dark iris, slit pupil turned to the Watcher, opening during the charge
  const o=Math.min(1,open/Z.open),ex=Math.cos(ang)*r*.18,ey=Math.sin(ang)*r*.18;
  if(o>0){ctx.save();ctx.translate(x+ex,y+ey);ctx.beginPath();ctx.ellipse(0,0,r*.62,r*.62*Math.max(.08,o),ang,0,Math.PI*2);
    if(ill){ctx.strokeStyle='rgba(241,233,255,.8)';ctx.lineWidth=1.4;ctx.stroke()}
    else{ctx.fillStyle='#12031f';ctx.fill();ctx.strokeStyle=`rgba(${rg},1)`;ctx.lineWidth=1.8;ctx.stroke();
      ctx.beginPath();ctx.ellipse(0,0,r*.12,r*.5*o,ang+Math.PI/2,0,Math.PI*2);ctx.fillStyle='#fff7ff';ctx.fill();glowC(0,0,r*.9,rg,.35*o)}
    ctx.restore()}
  ctx.restore()}
/* ragged wisps behind a real orb in flight (instead of a soft halo only) */
function orbWisps(pts,r,ty){const Z=ORB_MENACE,rg=SP.orb.type[ty||'normal'].col.match(/\d+,\d+,\d+/)[0];ctx.save();ctx.lineCap='round';
  for(let j=0;j<pts.length-1;j++){const a=pts[j],b=pts[j+1],f=1-j/pts.length;for(let k=0;k<2;k++){const s=(k?1:-1)*r*.6*f*(1+.4*Math.sin(gt*30+j*2+k));
    ctx.strokeStyle=`rgba(${rg},${.7*f})`;ctx.lineWidth=2.4*f+.5;ctx.beginPath();ctx.moveTo(a.x,a.y+s*.6);ctx.lineTo(b.x+Math.sin(gt*40+j)*3,b.y+s);ctx.stroke()}}ctx.restore()}
function ghostOrb(x,y,r,al){ctx.save();ctx.globalAlpha*=al;glowC(x,y,r*2.7,'190,160,255',.55);
  const R=r*1.12,lw=Math.max(3,r*.3),TAU2=Math.PI*2;ctx.lineCap='butt';ctx.setLineDash([]);ctx.strokeStyle='rgba(20,8,40,.9)';ctx.lineWidth=lw+4;ctx.beginPath();ctx.arc(x,y,R,0,TAU2);ctx.stroke();
  ctx.setLineDash([R*.53,R*.31]);ctx.lineDashOffset=-gt*34;ctx.strokeStyle='#f1e9ff';ctx.lineWidth=lw;ctx.stroke();ctx.setLineDash([]);ctx.lineDashOffset=0;ctx.restore()}
function tearDrop(x,y,r,a,al){ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r*2.3);ctx.bezierCurveTo(r*.5,-r*1.1,r,-r*.6,r,0);ctx.arc(0,0,r,0,Math.PI);ctx.bezierCurveTo(-r,-r*.6,-r*.5,-r*1.1,0,-r*2.3);
  ctx.fillStyle='#8f86f0';ctx.fill();ctx.strokeStyle='#eee9ff';ctx.lineWidth=1.6;ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(-r*.35,-r*.1,r*.28,0,Math.PI*2);ctx.fill();ctx.restore()}
/* the wail's wave: the living wave in violet glass (lip of foam, curl, spray), front on the left (the Illusion's wave is mirrored by `ill`), h = height in px;
   instead of tears it carries splinters of mirror along its crest, then throws them behind it */
function glassShard(x,y,r,a,al){ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.moveTo(0,-r*2.5);ctx.lineTo(r*.75,-r*.2);ctx.lineTo(r*.3,r*1.2);ctx.lineTo(-r*.65,r*.5);ctx.closePath();
  const g=ctx.createLinearGradient(-r,-r*2,r,r);g.addColorStop(0,'#f4efff');g.addColorStop(.5,'#a99cf5');g.addColorStop(1,'#4a3aa8');ctx.fillStyle=g;ctx.fill();ctx.lineJoin='round';ctx.strokeStyle='#f3efff';ctx.lineWidth=1.4;ctx.stroke();ctx.restore()}
function tearWave(x,h,ill,al,t){if(al<=0||h<4)return;const sc=h/100,d=ill?-1:1;ctx.save();ctx.translate(x+33*sc*d,0);ctx.scale(d,1);lameOn(ctx,GY,0,h,al*ctx.globalAlpha,t,'violet');
  ctx.translate(0,GY);ctx.scale(sc,sc);ctx.globalAlpha*=al;
  for(let i=0;i<9;i++){const u=i/8;glassShard(75-u*110+Math.sin(t*11+i)*3,-100*(.82+Math.sin(u*Math.PI)*.3)+Math.cos(t*9+i*2)*3,3.5+(i%3)*1.8,-.9+u*.5+Math.sin(t*6+i)*.2,1)}
  for(let i=0;i<10;i++){const k=(t*1.8+i*.137)%1;glassShard(-100*(.35+k*.7)+(i%3)*9,-100*(.95+(i%4)*.1)+k*k*105,3+(i%2)*1.8,-.6+k*3,1-k*.5)}
  ctx.restore()}
/* the mirrors of the hall announce what they are going to do (maquette): lit before they let the orbs of the mirror dance through,
   cracked 0.45 s before they burst (rain and dance); drawing only, read from the threats */
function craquelure(x,y,k){mirFelures(x,y,k)}
function mirrorTells(){
  const lit={};
  for(const th of S.threats){if(th.k==='orb'&&th.vsi!=null){const e=lit[th.vsi]||(lit[th.vsi]={on:99,off:th.ti+.3});e.on=Math.min(e.on,th.t0-.6)}}
  for(const th of S.threats){if(th.k!=='shard'||!th.fly||th.fi!==0)continue;if(lit[th.si])lit[th.si].off=th.t0;
    if(gt>=th.t0-.45&&gt<th.t0){const m=th.fa?faceMirror():shardPos(th.si);craquelure(m.x,m.y,clamp((gt-th.t0+.45)/.4,0,1))}}
  for(const si in lit){const e=lit[si];if(gt<e.on||gt>=e.off)continue;const m=shardPos(+si),a=clamp((gt-e.on)/.4,0,1);
    mirAllume(+si,m,a);WX.miroir(m,a,false)}}   // planche C2 P1 : son reflet apparaît dans l'eau en même temps
function drawOrbs(){
  mirrorTells();frzDraw();mirMorceaux();
  for(const th of S.threats){
    if(gt<th.t0)continue;
    if(th.k==='back'&&gt<th.tl){   // a dodged illusion is gone: a ring tightens on the point where it will land, the orb reappears when the ring ends
      const k=(gt-th.t0)/(th.tl-th.t0),R=VOICE_FX.ring,rx=HX+30,ry=HY;ctx.save();ctx.strokeStyle=`rgba(244,236,255,${.25+.65*k})`;ctx.lineWidth=2+2*k;
      ctx.beginPath();ctx.arc(rx,ry,R.r0*(1-k)+9,0,Math.PI*2);ctx.stroke();glowC(rx,ry,24+18*k,'201,168,255',.3*k);ctx.restore();continue}
    if(th.k==='orb'||th.k==='back'){
      const back=th.k==='back',h=back?{x:HX-110,y:HY-56}:voiceHand(th.src,1,th),tx=HX+(back?30:14),ty=HY; // a returning reflection lands on the real hit point (HX+30, as HIT elsewhere), not on the Watcher's centre
      let x,y,r=17,a=1,p=0,dash=th.real?0:1,trail=null;
      if(gt<th.tl){const k=(gt-th.t0)/(th.tl-th.t0);if(back){const e=eout(k);x=lerp(tx,h.x,e);y=lerp(ty,h.y,e)-Math.sin(Math.PI*k)*30;dash=1-k}else{x=h.x;y=h.y;r=5+12*k}}
      else{p=(gt-th.tl)/(th.ti-th.tl);
        if(th.done){if(th.res==='hit'||th.res==='pass'){if(gt-th.okT>.05)continue;p=1}else{a=Math.max(0,1-(gt-th.okT)/(th.res==='fooled'?VOICE_FX.ring.fade:.45))}}
        if(th.vsi!=null){   // mirror dance: the orb goes into a mirror of the hall and comes out of it
          const m=shardPos(th.vsi),q=SP.dance.split,pp=Math.min(p,1.15);
          if(pp<q){x=lerp(h.x,m.x,pp/q);y=lerp(h.y,m.y,pp/q)}else{x=lerp(m.x,tx,(pp-q)/(1-q));y=lerp(m.y,ty,(pp-q)/(1-q))}
          if(Math.abs(pp-q)<.15){mirAllume(th.vsi,m,1-Math.abs(pp-q)/.15);WX.miroir(m,1-Math.abs(pp-q)/.15,true)}   // planche C2 P1 : le miroir traversé s'allume en violet, avec son reflet dans l'eau
         
          if(pp>=q&&!th.pv){th.pv=1;burst(m.x,m.y,10,'#ece4ff',4,.4);MUSIC.fx('glints')}}
        else{const arc=q=>Math.sin(Math.PI*Math.min(q,1))*(th.k==='back'?20:40),ev=q=>th.k==='orb'?Math.pow(Math.min(q,1),ORB_MENACE.ease)*(q>1?q:1):q,pv=ev(p);   // the orb hesitates, then rushes (visual only: impact time unchanged)
          x=lerp(h.x,tx,pv)+(th.k==='orb'?Math.sin(gt*47)*ORB_MENACE.jitter*Math.max(0,1-p*3):0);y=lerp(h.y,ty,pv)-arc(pv);
          if(th.real&&p<1)trail=[1,2,3,4,5].map(j=>{const q=ev(Math.max(0,p-j*.035));return{x:lerp(h.x,tx,q),y:lerp(h.y,ty,q)-arc(q)}})}}   // a real orb drags a short light trail (an illusion has none)
      if(th.done&&th.res!=='hit'&&th.res!=='pass'&&!th.bd){th.bd=1;burst(x,y,8,th.real?'#f1e9ff':'#d8caff',4,.35)}   // dodged / dissolved: a few sparks
      if(a<=0)continue;
      if(th.k==='orb')WX.orb(th,x,y,r,a);   // planche C2 P1 : gouttes aspirées, sillage mauve et reflet dans l'eau, identiques pour les réelles et les illusions
      ctx.save();ctx.globalAlpha=a;
      if(th.real&&gt>=th.tl){const sh=clamp(1-(GY-y)/400,.25,1);ell(x,GY+3,r*1.6*sh,5*sh,`rgba(0,0,0,${.5*sh})`)}
      // every orb is full; an illusory one (clones' included) has a dotted outline, a real one casts its shadow (above)
      // an illusory orb is a hollow ring (no bright centre) with a paler halo; a real one is solid
      {const OT=SP.orb.type[th.ty||'normal'];   // charge at the face: halo and crackling sparks of the type (flight: the usual violet)
        if(trail)trail.forEach((q,j)=>glowC(q.x,q.y,r*(23-3*j)/17,OT.col.match(/\d+,\d+,\d+/)[0],.6-.09*(j+1)));
        if(gt<th.tl&&th.k==='orb'){const kc=(gt-th.t0)/(th.tl-th.t0),rg=OT.col.match(/\d+,\d+,\d+/)[0];glowC(x,y,18+30*kc,rg,.5+.4*kc);ctx.strokeStyle=`rgba(${rg},${kc})`;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(x,y,30*(1-kc)+6,0,Math.PI*2);ctx.stroke()}   // announce: halo and a ring that closes on the hand (maquette: proj, 0.45 s)
        if(dash<.999){ctx.save();ctx.globalAlpha*=1-dash;LB.drawOrb(ctx,x,y,r,{real:th.real,ch:gt<th.tl,halo:OT.halo,col:OT.col,spark:OT.spark,t:gt,dash:0});ctx.restore()}   // drawn in shared/js/20-watcher.js
        if(dash>.001)ghostOrb(x,y,r,dash);
        if(th.k==='orb'){if(trail&&th.real)orbWisps([{x,y},...trail],r,th.ty);orbMenace(x,y,r,th.ty,!th.real,gt<th.tl?(gt-th.t0)/(th.tl-th.t0):1,Math.atan2(ty-y,tx-x),1)}}   // thorns, eye and wisps (ORB_MENACE)   // illusion (clones' included), or a returning reflection still hollow   // drawn in shared/js/20-watcher.js (same orb in the Tutorial tab)
      ctx.restore();
    }else if(th.k==='shard'){
      if(th.fly){   // the mirror explodes (once), hidden from the hall until its fragments are gone
        if(!th.fa)(S.shardGone||(S.shardGone={}))[th.si]=Math.max(S.shardGone[th.si]||0,th.ti+1.2);
        if(!th.bk0){th.bk0=1;if(!th.fi){const m=th.fa?faceMirror():shardPos(th.si);mirCasse(m.x,m.y);MUSIC.fx('crackGlass');S.shake=Math.max(S.shake,7);if(th.rb)roomBreak()}}}
      const o=th.from!=null?{x:voicePos(th.from).x,y:voicePos(th.from).y-90,s:24}:th.fly?{...fragPos(th,Math.min(gt,th.t0+th.fd)),s:SP.mirror.size}:shardPos(th.si),tx=HX+16,ty=HY-10;let x,y,a=1,ang;
      if(gt<th.tl){const k=th.fly?clamp(1-(th.tl-gt)/th.tw,0,1):(gt-th.t0)/(th.tl-th.t0);x=o.x;y=o.y;ang=Math.atan2(ty-y,tx-x);th.vk=k}   // while it aims, its edge lights up (mirDard)
      else{let p=(gt-th.tl)/(th.ti-th.tl);if(th.done){if(th.res==='hit'){if(gt-th.okT>.05)continue;p=1}else{a=Math.max(0,1-(gt-th.okT)/.3);}}
        p=Math.min(p,1);x=lerp(o.x,tx,ein(p));y=lerp(o.y,ty,ein(p));ang=Math.atan2(ty-o.y,tx-o.x);if(th.done&&th.res!=='hit'){const Q=mirPlonge(th,o,tx,ty);x=Q.x;y=Q.y;a=Q.a;ang=Q.ang}}   // dodged: it dives into the water in front of the Watcher
      if(a<=0)continue;
      WX.shard(th,x,y,ang,o,a);   // planche C2 P1 : un fil de lumière froide pendant la descente ; l'éclat paré tombe dans l'eau
      ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(ang+Math.PI/2);const s=o.s*.8*SP.mirror.draw;
      mirDard(th,s);ctx.restore();
    }else if(th.k==='cri'){
      criDraw(th)
    }else if(th.k==='cwave'){
      drawEchoFinish(th)
    }else if(th.k==='wail'&&gt<th.tl){
      drawTears(th)   // tears born at the face run down and fall into the water; the wave leaves the fall point (drawing only)
    }else if(th.k==='wail'&&gt>=th.tl){
      drawTears(th);
      let p=(gt-th.tl)/(th.ti-th.tl),a=1;if(th.done){if(th.res==='hit')continue;a=Math.max(0,1-(gt-th.okT)/.4)}
      // the wave runs from its source to the body: at ti (p=1) its leading edge touches the Watcher (reach px from HX, as the returning reflection)
      const Wl=SP.wail,sc=wailSrc(th),x0=sc.x0,xe=th.ill?HX-Wl.reach-Wl.edge:HX+Wl.reach+Wl.edge;
      if(gt-th.tl<.5){const q=(gt-th.tl)/.5;ctx.save();ctx.strokeStyle=`rgba(200,160,255,${.6*(1-q)})`;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x0,GY+4,8+30*q,2+6*q,0,0,Math.PI*2);ctx.stroke();ctx.restore()}   // the ripple of the fall
      const x=lerp(x0,xe,Math.min(p,1.25)),hw=lerp(36,128,eout(clamp((gt-th.tl)/.6,0,1)));
      WX.wail(th,x,hw,a);   // planche C2 P1 : la crête soulève l'eau sous le Veilleur, les reflets ondulent, les fêlures proches luisent
      tearWave(x,hw,th.ill,a,gt);   // violet water with a white crest, tears carried then thrown (the Illusion's wave goes the other way)
    }
  }
  if(S.dodgeFlash!=null){const q=(gt-S.dodgeFlash)/VOICE_FX.flash.t;   // flash on the Watcher at every successful dodge
    if(q>=0&&q<1){ctx.save();ctx.globalCompositeOperation='lighter';glow(HX+10,HY-10,VOICE_FX.flash.r,'rgba(190,255,245,.95)',.75*(1-q));ctx.restore()}}
}
/* a small hooded echo (the finish of the Echoes rage), s = scale */
/* the finish of the Echoes rage (th = cwave): the echoes take place on a circle round the Watcher, converge in a single wave; a dodge dissolves it (flash + wave) */
function drawEchoFinish(th){
  const Z=VOICE_FX.finish,cx=HX+10,cy=HY-10;
  if(th.done){
    if(th.res!=='ok')return;
    const q=(gt-th.okT)/Z.dis;if(q>=1)return;
    if(!th.sf){th.sf=1;burst(cx,cy,16,'#ece4ff',6,.5);MUSIC.fx('glints')}
    ctx.save();ctx.globalCompositeOperation='lighter';glowC(cx,cy,110,'230,220,255',.8*(1-q));glowC(cx,cy,70+90*q,'255,226,150',.5*(1-q));
    {const g=clamp((q-.15)/.85,0,1);if(g>0){ctx.strokeStyle=`rgba(255,226,150,${.8*(1-g)})`;ctx.lineWidth=4*(1-g)+1;ctx.beginPath();ctx.ellipse(cx,cy,24+240*eout(g),(24+240*eout(g))*.55,0,0,Math.PI*2);ctx.stroke()}}
    ctx.strokeStyle=`rgba(236,228,255,${.85*(1-q)})`;ctx.lineWidth=5*(1-q)+1;ctx.beginPath();ctx.ellipse(cx,cy,30+280*eout(q),(30+280*eout(q))*.55,0,0,Math.PI*2);ctx.stroke();ctx.restore();return}
  const form=clamp((gt-th.t0)/(th.tl-th.t0),0,1),conv=clamp((gt-th.tl)/(th.ti-th.tl),0,1);
  if(form>=1&&!th.sf0){th.sf0=1;MUSIC.fx('echoArrive')}
  const crowns=th.dbl?[{r:1,off:0,d:1},{r:Z.rIn,off:.5,d:-1}]:[{r:1,off:0,d:1}];
  ctx.save();
  for(const C of crowns){const R=lerp(Z.r0*C.r,22,ein(conv));
    for(let i=0;i<Z.n;i++){const a=(i+C.off)*Math.PI*2/Z.n+C.d*rt*.5*(1+conv*2),ex=cx+Math.cos(a)*R,ey=cy+Math.sin(a)*R*.55,o=voicePos(1+i%2);
      const x=lerp(o.x,ex,eout(form)),y=lerp(o.y-60,ey,eout(form));glowC(x,y,24,'220,200,255',.9*form);ctx.fillStyle=`rgba(255,255,255,${form})`;ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fill()}   // 8 lights (maquette), no longer hooded wisps
    if(form>=1){ctx.strokeStyle=`rgba(220,200,255,${.2+.5*conv})`;ctx.lineWidth=2+3*conv;ctx.beginPath();ctx.ellipse(cx,cy,R,R*.55,0,0,Math.PI*2);ctx.stroke()}}
  if(conv>0)glowC(cx,cy,40+70*conv,'220,200,255',.5*conv);
  ctx.restore()}
/* ---- Phase II · the Rust Elder ---- */
function P1(stage,f,b,final,rage){
  const T=[],K=vdk();let t=b,sp='',gi=0;
  // every spell is a group (g): its inside rhythm is kept, the floor applies between groups (see `space` below)
  const G=fn=>(...a)=>{const n=T.length,g=gi++;fn(...a);for(let i=n;i<T.length;i++)T[i].g=T[i].g==null?g:T[i].g};
  // harpoon: pierces the Watcher (block), sticks in the wood behind him, then is recalled tearing out a plank: two blocks, upper then lower
  const harpoon=G(()=>{const H=SP.harpoon,ti=t+H.fly*f,rc=ti+H.stick*f,p1=rc+H.pl1*f,p2=p1+H.gap*f,ret=p2+H.back*f,hp={k:'hpOut',t0:t,ti,rc,p1,p2,tb:ret,ret};
    T.push(hp);T.push({k:'plank',n:1,t0:rc,ti:p1,hp});T.push({k:'plank',n:2,t0:rc,ti:p2,hp});t=ret+H.after*f;sp='harpoon'});
  // the water wave: he lifts his foot, the shock wave grows towards the Watcher (block); `anchor` = struck by the anchor (Hard sweep): no beam
  const wave=(big,anchor)=>{const ti=t+SP.wave.hit*f;T.push({k:'wave',t0:t,tl:t+SP.wave.land*f,ti,big:!!big,anchor:anchor?1:0});
    if(anchor)T.push({k:'slam',t0:t,ti:t+SP.wave.land*f,real:false,done:true});return ti};   // (the slam is only the anchor's picture)
  // the vibrations drop a plank on the Watcher: two blocks
  const rafter=ti=>{T.push({k:'rafter',n:1,t0:ti,ti:ti+SP.wave.fall1*f});T.push({k:'rafter',n:2,t0:ti+.2*f,ti:ti+SP.wave.fall2*f});t=ti+SP.wave.after*f};
  const surge=G(()=>{rafter(wave());sp='wave'});
  // the anchor combo: 2 / 3 / 4 linked strikes (impacts every SP.sweep.d[..]); in Hard the 4th smashes the ground: a water wave, part of the series
  const sweep=G(()=>{const Z=SP.sweep,D=Z.d[K],n=D.length+1,hw=K==='hard',m=f,tis=[t+Z.ts*f];D.forEach(d=>tis.push(tis[tis.length-1]+d*m));
    const cb={t0:t,tis,types:tis.map((x,i)=>hw&&i===n-1?'plant':i%2===0?'slam':'sweep'),lg:[false,...D.map(d=>d>=Z.long)],end:tis[n-1]+.95},t0=t;
    for(let i=0;i<n;i++){
      if(hw&&i===n-1){t=tis[i]-SP.wave.land*f;const n0=T.length,ti=wave(false,true);T.slice(n0).forEach(x=>x.cb=cb);t=ti+Z.after*f}
      else T.push({k:'sweep',t0:i?tis[i-1]:t0,ti:tis[i],cb})}
    if(!hw)t=tis[n-1]+Z.after*f;sp='sweep'});
  // rage 2 (Hard), double wave: foot 1 -> wave + plank, foot 2 -> wave + plank, then a harpoon (counted in the series, no counter of its own)
  const wv=G(big=>rafter(wave(big))),dwave=()=>{wv();wv(true);harpoon();sp='dwave'};
  // the Rust (decision of 1 Dec 2026: no longer a rage): cast as the first spell after the first rage and relaunched (anchor combo, no new cloud, cloud kept) until its counter passes (S.rust.won)
  // he strikes the hull, the cloud grows and stays until the ship collapses; then a sweep
  const rust=()=>{const R=SP.rust;if(S.rust)t+=R.pause*f;else{const st=t+R.strike*f,tc=st+R.grow*f;S.rust={t0:t,st,tc,end:Infinity};t=tc+R.pause*f}sweep();sp='rust'};
  // rage 1, « Lame de fond » (LAME): the fist strikes the hull, the crack, a wave (block); second blow, the great blade carrying the plank (block), the plank thrown (block). No anchor.
  const lame=G(()=>{const Z=LAME,s=t,o=Z.o[K],th=[],add=(k,a,b)=>th.push({k,t0:s+a*f,ti:s+b*f}),ch=SP.glas.chain,P1=Z.plank1[K];
    add('lame',Z.t0[0],Z.ti[0]);if(P1)add('lame',P1.throw,P1.ti);if(Z.chain1[K])add('dchain',Z.chain1[K]-ch,Z.chain1[K]);
    add('lame',Z.t0[1]+o,Z.ti[1]+o);add('lame',Z.t0[2]+o,Z.ti[2]+o);if(Z.chain2[K]){const e=Z.ti[2]+o+Z.chain2[K];add('dchain',e-ch,e)}
    const last=th[th.length-1];last.tb=last.ti+Z.tail*f;th.forEach(x=>T.push(x));
    (S.lames||(S.lames=[])).push({th,o:th[0],f,dt:o,p1:!!P1});t=last.ti+Z.after*f;sp='lame'});
  // final assault, glas: the head bell rings, echoes cross the ship towards the Watcher (each one blocked is sent back at the Elder)
  const glas=G(()=>{const Q=SP.glas,id=S.glasId=(S.glasId||0)+1,tw0=t+Q.bell*f;let e=t;
    for(let i=0;i<Q.n;i++){const tw=tw0+i*Q.gap*f,ti=tw+Q.hit*f;T.push({k:'toll',t0:t,tw,ti,gid:id});e=ti}t=e+Q.after*f});
  // between two glas, a piece of the scenery falls: a plank (2 blocks) or a chain (1 block); a block, no counter
  const decor=G(()=>{if(Math.random()<.5)rafter(t);else{T.push({k:'dchain',t0:t,ti:t+SP.glas.chain*f});t+=(SP.glas.chain+SP.glas.after)*f}});
  // the floor: the first real impact of each group is at least SP.floor after the last one of the previous groups (whole group pushed back)
  const fin=()=>{const fl=SP.floor[K],real=x=>x.real!==false&&x.ti!=null,seen=new Set();let prev=-99;
    for(const x of S.threats)if(real(x)&&!x.done)prev=Math.max(prev,x.ti);
    for(let g=0;g<gi;g++){const it=T.filter(x=>x.g===g);if(!it.length)continue;const re=it.filter(real);if(!re.length)continue;
      const first=Math.min(...re.map(x=>x.ti)),e=Math.max(0,prev+fl-first);
      if(e>0){for(const x of it){for(const k of['t0','tl','ti','tw','tb','rc','p1','p2','ret'])if(typeof x[k]==='number')x[k]+=e;
        if(x.cb&&!seen.has(x.cb)){seen.add(x.cb);x.cb.t0+=e;x.cb.end+=e;x.cb.tis=x.cb.tis.map(v=>v+e)}}}
      prev=Math.max(prev,...re.map(x=>x.ti))}
    S.lastCombo=gi>1&&!final&&!rage;T.spell=sp;return T};
  if(rage){(rage>1?dwave:lame)();return fin()}
  if(!final&&S.rageN>=1&&!(S.rust&&S.rust.won)){rust();return fin()}   // the Rust (decision of 1 Dec 2026): first spell once the first rage is over, relaunched until its counter passes, never in the rotation
  if(final){const left=Math.max(1,SP.glas.need[K]-(S.glasN||0));for(let i=0;i<left;i++){if((S.glasN||0)+i>0)decor();glas()}sp='glas';return fin()}
  // one counter per series: Easy = one spell per series; Normal = 3 single spells and 3 combos, then only combos after the rage; Hard = combos of 2 spells, of 3 after the second rage
  const one=[harpoon,sweep,surge],duo=[()=>{harpoon();sweep()},()=>{sweep();surge()},()=>{surge();harpoon()}],trio=[()=>{sweep();surge();harpoon()},()=>{surge();sweep();harpoon()},()=>{harpoon();surge();sweep()}];
  const p0=K==='easy'?one:[...one,...duo],p1=K==='easy'?one:[...duo,trio[0]];   // Hard = Normal's combos (decision of 19 Dec 2026)
  pick(stage?p1:p0)();return fin();
}
/* the plank torn out by the harpoon (phase II): stuck in the wood behind the Watcher (q), then flown to his head (a: first block) and
   down his body (b: second block), tilted by `ang`; the harpoon is planted in it */
/* maquette A15 (scene « Harpon et planche »): the board lies on the deck behind the Watcher (q), is torn up and tumbles (angle 0 -> 1.85 rad), takes him from behind with its UPPER nail (a),
   then pivots (1.85 -> 1.29) and takes him with the LOWER nail (b). Positions: the maquette's, moved to the game's Watcher; the impact moments are the game's (rc, p1, p2). */
const PLANK={q:{x:HX-126,y:GY-4},a:{x:HX-88,y:HY-3},b:{x:HX-84,y:HY+13},len:150,rest:.02,ang1:1.85,ang2:1.29};
function plankAng(hp,at){const P=PLANK;
  if(at<=hp.rc)return P.rest;
  if(at<=hp.p1)return lerp(P.rest,P.ang1,eout(clamp((at-hp.rc)/(hp.p1-hp.rc),0,1)));
  return lerp(P.ang1,P.ang2,eio(clamp((at-hp.p1-.08)/(hp.p2-hp.p1-.08),0,1)))}
function plankPos(hp,at){const P=PLANK;
  if(at<=hp.rc)return{x:P.q.x,y:P.q.y};
  if(at<=hp.p1){const k=ein(clamp((at-hp.rc)/(hp.p1-hp.rc),0,1));return{x:lerp(P.q.x,P.a.x,k),y:lerp(P.q.y,P.a.y,k)}}
  const k=clamp((at-hp.p1)/(hp.p2-hp.p1),0,1);return{x:lerp(P.a.x,P.b.x,k),y:lerp(P.a.y,P.b.y,k)}}
/* the anchor combo (sweep): a single linked movement, impact poses by strike type (slam = from above, sweep = from the side), no return to rest
   between two strikes: after each impact the anchor is raised, held (trembling) if the gap is a delay, then falls. cb = {t0, tis, types, lg, end} */
const SWP={slam:{mid:{a:-1.3,c:-1.3,l:-30},hit:{a:-3.5,c:-3.5,l:-175}},
  plant:{mid:{a:-1.3,c:-1.3,l:-30},hit:{a:-1.7,c:-4.71,l:-130}},   // Hard, last strike: planted upright in front of him (sets off the wave, does not hit the Watcher)
  sweep:{mid:{a:.1,c:.1,l:20},hit:{a:2.7,c:2.7,l:-165}}};
const comboAct=()=>{for(const t of S.threats)if(t.cb&&gt>=t.cb.t0&&gt<=t.cb.end)return t.cb;return null};
function comboPose(r,cb){
  const L=cb.tis,n=L.length;r.onBack=false;
  if(gt>=L[n-1]){   // follow-through, then the anchor goes back to his back (as the single strikes did)
    const af=gt-L[n-1],slam=cb.types[n-1]!=='sweep',Q=SWP[cb.types[n-1]].hit,hold=.22,ret=.5,e=eio(clamp((af-hold)/ret,0,1));
    if(af>hold+ret){r.onBack=true;r.armA=lerp(ARM_BACK,ARM_REST,clamp((af-hold-ret)/.2,0,1));return}
    if(slam){r.armA=lerp(Q.a,ARM_BACK,e);r.clap=lerp(Q.c,BACK_DIR-TWO_PI,e);r.lunge=lerp(Q.l,0,e)}
    else{r.armA=lerp(2.7,ARM_BACK+TWO_PI,e);r.clap=lerp(2.7,BACK_DIR,e);r.lunge=lerp(-165,0,e)}
    return}
  let i=0;while(gt>=L[i])i++;
  const T0=i?L[i-1]:cb.t0,p=(gt-T0)/(L[i]-T0),fr=!i?[.3,0,.42,.28]:cb.lg[i]?[.18,.3,.3,.22]:[.22,0,.5,.28],c1=fr[0],c2=c1+fr[1],c3=c2+fr[2],
        P0=i?SWP[cb.types[i-1]].hit:{a:ARM_REST,c:BACK_DIR,l:0},RA={a:ARM_BACK,c:BACK_DIR,l:0},M=SWP[cb.types[i]].mid,Hh=SWP[cb.types[i]].hit;
  const set=(A,B,e)=>{r.armA=lerp(A.a,B.a,e);r.clap=lerp(A.c,B.c,e);r.lunge=lerp(A.l,B.l,e)};
  if(p<c1)set(P0,RA,eio(p/c1));
  else if(p<c2){set(RA,RA,0);const w=Math.sin(gt*55)*.04;r.armA+=w;r.clap+=w}   // the delay: held up, trembling
  else if(p<c3)set(RA,M,eio((p-c2)/fr[2]));
  else set(M,Hh,ein((p-c3)/fr[3]))}
function anim1(){
  const r=anim1raw();const th=curAct(['slam','sweep'],.75);if(th&&th.ls)r.lunge*=th.ls;
  if(S.cine)return r;
  const hp=S.threats.find(t=>t.k==='hpOut'&&gt>=t.t0&&gt<=t.ret+.05);
  if(hp){const w=hp.ti-.38,hand={x:-150,y:GY-218},hero={x:HX+40-700,y:HY-6};
    r.lunge=0;
    if(gt<w){r.larm=eio(clamp((gt-hp.t0)/(w-hp.t0),0,1))}
    else{r.larm=1;let pos;
      if(gt<=hp.ti){const k=ein(clamp((gt-w)/(hp.ti-w),0,1));pos={x:lerp(hand.x,hero.x,k),y:lerp(hand.y,hero.y,k)-Math.sin(Math.PI*k)*40}}
      else if(gt<hp.rc){const k=eout(clamp((gt-hp.ti)/.2,0,1));pos={x:lerp(hero.x,PLANK.q.x-700,k),y:lerp(hero.y,PLANK.q.y,k)-Math.sin(Math.PI*k)*50}}   // jumps over the guard and plants itself in the board behind the Watcher (maquette)
      else if(gt<=hp.p2){const q=plankPos(hp,gt);pos={x:q.x-700,y:q.y}}                                                            // carried by the plank
      else{const q=plankPos(hp,hp.p2),k=eio(clamp((gt-hp.p2)/(hp.ret-hp.p2),0,1));pos={x:lerp(q.x-700,hand.x,k),y:lerp(q.y,hand.y,k)}}
      r.harp={x:pos.x,y:pos.y};
      if(!hp.sf&&gt>=w){hp.sf=1;MUSIC.fx('whoosh');MUSIC.fx('chainSlip')}}}
  {const L=lameLive();if(L){r.lunge=0;r.lame=lamePose((gt-lameT0(L))/L.f,L.dt)}}   // « Lame de fond »: the fist behind him, the lean, the heart (34-p2-boss.js)
  if(S.rust&&gt>=S.rust.t0&&gt<S.rust.st+.3)r.toll=Math.max(r.toll,.8);   // he strikes the hull, the bell shakes
  const kc=S.cnt&&S.cnt.k===1?S.cnt:null;   // counters: the Elder's bell shakes (sweep: the echo; finish: the resonance, louder and louder)
  if(kc&&kc.spell==='sweep'){const q=(gt-kc.t)/kc.dur;if(q>.3&&q<.8)r.toll=Math.max(r.toll,.5)}
  if(kc&&kc.spell==='finish'){const F=SP.finish;r.toll=Math.max(r.toll,.35+.65*clamp((gt-kc.t)/finishAt(F.strikes-1),0,1))}
  if(gt<S.roarT+S.roarD)r.toll=Math.max(r.toll,.9);
  const st=S.threats.find(t=>t.k==='wave'&&!t.anchor&&gt>=t.t0&&gt<=t.tl+.1);
  if(st){const up=st.tl-.18;r.stomp=gt<up?eout(clamp((gt-st.t0)/(up-st.t0),0,1))*46:lerp(46,0,ein(clamp((gt-up)/.18,0,1)))}
  return r;
}
function drawKingFx(){
  if(S.rust&&gt>=S.rust.tc-.5&&comboAct()&&S.clapTip){ctx.save();ctx.globalCompositeOperation='lighter';glow(S.clapTip.x,S.clapTip.y,60,'rgba(255,214,170,.9)',.6);ctx.restore()}   // maquette: a warm rim keeps the anchor readable in the rust cloud
  for(const th of S.threats){
    if(th.k==='wave'&&gt>=th.tl&&!th.sf){th.sf=1;S.shake=Math.max(S.shake,th.anchor?13:10);MUSIC.fx(th.anchor?'slam':'step');burst(662,GY,18,'#cff7ef',5,.6,.4)}
    if(th.k==='wave'&&gt>=th.tl){const big=th.big?1.35:1,k=clamp((gt-th.tl)/(th.ti-th.tl),0,1);
      if(gt<th.ti)drawWave(lerp(650,HX+40,eio(k)),lerp(14,86*big,eout(k)),1);
      else{const q=(gt-th.ti)/.55;if(q<1)drawWave(lerp(HX+40,-90,q),86*big*(th.res==='ok'?1-q*.6:1-q*.3),th.res==='ok'?1-q*.5:1);
        if(!th.wf&&q>=.62){th.wf=1;S.shake=Math.max(S.shake,13);MUSIC.fx('rumble');for(let i=0;i<14;i++)addPart({x:Math.random()*W,y:-4,vx:(Math.random()-.5)*.25,vy:.3,g:.28,t0:gt,life:1.6,c:'#7a6a56',r:2})}
        if(!th.bf){th.bf=1;burst(HX+40,GY-50,th.res==='ok'?26:14,'#e6f8f2',6,.7,.3)}}}
  }
  comboFx();drawRafter();drawPlank();drawDChain();drawEchoes();lameDraw();
}
/* the anchor combo (maquette `comboAncre`): a warm glow on the raised anchor while it trembles, the comet of the fall (two light bands along the path of its tip over the last .11 s,
   frozen at the shock and fading), sparks at each impact and, on the first and the last, dust pushed along the deck. The tip's path is recorded each frame (S.clapHist). */
function comboFx(){const cb=comboAct(),H=S.clapHist||(S.clapHist=[]);
  if(S.clapTip&&cb){H.push({t:gt,x:S.clapTip.x,y:S.clapTip.y});while(H.length&&H[0].t<gt-.5)H.shift()}else{if(H.length)H.length=0;return}
  const at=tt=>{if(tt<=H[0].t)return H[0];for(let i=1;i<H.length;i++)if(tt<=H[i].t){const a=H[i-1],b=H[i],k=(tt-a.t)/Math.max(1e-6,b.t-a.t);return{x:lerp(a.x,b.x,k),y:lerp(a.y,b.y,k)}}return H[H.length-1]};
  const L=cb.tis,n=L.length,Ip={x:HX+54,y:GY-88};
  L.forEach((ti,i)=>{
    if(cb.lg[i]){const T0=i?L[i-1]:cb.t0,sg=ti-T0,a=T0+sg*.18,b=T0+sg*.48;if(gt>a&&gt<b+.03)glowC(S.clapTip.x,S.clapTip.y,80,'255,214,170',.5*smooth01(gt,a,.12)*(1-smooth01(gt,b,.03)))}   // the long delay: held up, trembling and lit
    const a=ti-.19;
    if(gt>a&&gt<ti+.12){const f=1-clamp((gt-ti)/.12,0,1),fin=Math.min(gt,ti);ctx.save();ctx.lineCap='round';
      for(const[ec,al,w]of[[0,.55,15],[.012,.22,34]])for(let j=0;j<18;j++){const x=fin-ec-.11*(j/18),y=fin-ec-.11*((j+1)/18);if(y<a)break;const p0=at(x),p1=at(y);
        ctx.strokeStyle=`rgba(255,200,150,${al*(1-j/18)*f})`;ctx.lineWidth=w*(1-j/18)+1;ctx.beginPath();ctx.moveTo(p0.x,p0.y);ctx.lineTo(p1.x,p1.y);ctx.stroke()}
      ctx.restore()}
    const k=(gt-ti)/.4;
    if(k>0&&k<1){sparkM(Ip.x+8,Ip.y,k,i===n-1?24:15,i===n-1?105:70,'#ffd6a0',51+i);
      if(i!==1||n===2){ctx.save();ctx.globalAlpha=(1-k)*.7;for(const dd of[-1,1])glowC(mqX(330)+dd*(30+(i?150:90)*k),mqY(416),22+26*k,'176,140,110',1);ctx.restore()}}})}
/* a breaking wave, crest towards the Watcher (left): front at x, height h, opacity a */
function drawWave(x,h,a){if(a<=0||h<=1)return;lameWave(x,h,a)}   // every wave of the game is the sea blade of the maquette (34-p2-boss.js): foam lip, curl, spray
/* the beam that falls after the wave (maquette « Onde et poutre »): a short board with two nails under it slides in from the upper left, takes the Watcher at the first shock,
   lifts and drops to the second, then falls to the deck and fades. Positions: the maquette's, moved to the game's Watcher (-32, +6); impact moments: the game's (r1.ti, r2.ti).
   Style of the hold behind it (CALE_FX / FER). */
const FER={dark:'#1e1216',mid:'#6a3a24',hi:'#a06a50',out:'#0a0f12',plate:'#33201a',rim:'rgba(176,244,220,.55)'};
const mqX=x=>x-32,mqY=y=>y+6;
/* Sorts faits d'éléments de la cale (Kevin, 18 déc. 2026, planche docs/planches/sorts-decor-c2.html) : planche = bordé arraché au pinceau, clous forgés qui chauffent en aplats,
   éclats de bois, trou laissé dans le pont, manille au bout de la chaîne du plafond. Aucun halo. Réglages : CALE_FX. */
const CALE_FX={bois:['#262423','#3d3935','#514941','#695c4d'],frais:['#7a6552','#9c8468'],rim:'rgba(190,245,224,.6)',patine:'rgba(79,170,150,.26)',rouille:'rgba(150,80,40,.4)',
  fer:['#1e1216','#33201a','#6a3a24','#a06a50'],ferRim:'rgba(176,244,220,.55)',chaud:['#ff9a35','#ffcf86','#fff3d0'],
  clou:{eclat:9},trou:{in:.12,out:.3,prof:5},copeau:{g:30,len:[4,9]},entree:.15,k:2};
const cfR=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const CFS={};
/* silhouette d'un bordé arraché : bouts en échardes (seed), léger voile du dessus */
function cfBord(L,seed){const r=cfR(seed),h=9,P=[];P.push([-L/2+2,-h]);for(let i=1;i<6;i++)P.push([-L/2+L*i/6,-h+(r()-.5)*1.2]);P.push([L/2-3,-h]);
  P.push([L/2+4+r()*4,-h*.55],[L/2-1,-h*.25],[L/2+7+r()*4,h*.1],[L/2+1,h*.45],[L/2+4+r()*3,h*.8],[L/2-2,h]);
  for(let i=5;i>0;i--)P.push([-L/2+L*i/6,h+(r()-.5)*1]);
  P.push([-L/2+1,h],[-L/2-5-r()*3,h*.7],[-L/2,h*.35],[-L/2-8-r()*4,0],[-L/2-1,-h*.4],[-L/2-4-r()*3,-h*.75]);return P}
function cfPlanche(L){const key=L|0;if(CFS[key])return CFS[key];const k=CALE_FX.k,w=L+36,h=40,c=document.createElement('canvas');c.width=w*k;c.height=h*k;const g=c.getContext('2d');g.scale(k,k);g.translate(w/2,h/2);
  const T=CALE_FX,P=cfBord(L,key*7+3),r=cfR(key*13+5),path=new Path2D();P.forEach((p,i)=>i?path.lineTo(p[0],p[1]):path.moveTo(p[0],p[1]));path.closePath();
  g.fillStyle=T.bois[0];g.save();g.translate(0,1.6);g.fill(path);g.restore();   /* chant du dessous, dans l'ombre */
  g.fillStyle=T.bois[2];g.fill(path);g.save();g.clip(path);
  g.fillStyle=T.bois[3];g.fillRect(-L,-10,2*L,6.5);g.fillStyle=T.bois[1];g.fillRect(-L,3.5,2*L,3.5);g.fillStyle=T.bois[0];g.fillRect(-L,6.6,2*L,4);
  g.lineCap='round';   /* fil du bois, au pinceau */
  for(let i=0;i<Math.round(L/9);i++){const x=-L/2+r()*L,y=-8+r()*15,l=14+r()*34;g.strokeStyle=r()<.55?'rgba(8,10,14,.34)':'rgba(132,104,84,.3)';g.lineWidth=.6+r()*1.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y+(r()-.5)*2.4,x+l,y+(r()-.5)*1.4);g.stroke()}
  {const x=-L*.18+r()*L*.1;g.strokeStyle='rgba(8,10,14,.45)';g.lineWidth=1;for(const q of[4.6,2.6]){g.beginPath();g.ellipse(x,.5,q*1.5,q*.75,0,0,7);g.stroke()}g.fillStyle='rgba(8,10,14,.5)';g.beginPath();g.ellipse(x,.5,1.6,.9,0,0,7);g.fill()}   /* un nœud */
  for(let i=0;i<4;i++){const x=-L/2+L*(.12+.25*i)+r()*12,l=L*(.07+r()*.09);g.strokeStyle=T.patine;g.lineWidth=2+r()*1.6;g.beginPath();g.moveTo(x,-5+r()*9);g.lineTo(x+l,-5+r()*9);g.stroke()}   /* patine d'eau de cale */
  for(const u of[-L*.35,L*.3]){g.fillStyle=T.rouille;g.beginPath();g.moveTo(u-2.4,1);g.lineTo(u+2.4,1);g.lineTo(u+1,9.5);g.lineTo(u-1.4,9.5);g.fill()}   /* coulure de rouille sous chaque ferrure */
  for(const sx of[-1,1]){g.fillStyle=T.frais[0];g.beginPath();g.moveTo(sx*(L/2-6),-9);g.lineTo(sx*(L/2+12),-2);g.lineTo(sx*(L/2-2),9);g.fill();g.fillStyle=T.frais[1];g.beginPath();g.moveTo(sx*(L/2-1),-6);g.lineTo(sx*(L/2+12),-1);g.lineTo(sx*(L/2),2);g.fill()}   /* bois frais aux cassures */
  g.restore();
  for(const u of[-L*.35,L*.3]){g.fillStyle=T.fer[0];g.fillRect(u-3.2,-2.2,6.4,6.4);g.fillStyle=T.fer[2];g.fillRect(u-3.2,-2.2,6.4,2.4);g.fillStyle=T.ferRim;g.fillRect(u-3.2,-2.2,6.4,.9)}   /* têtes de ferrure */
  g.strokeStyle=T.rim;g.lineWidth=1.3;g.lineJoin='round';g.beginPath();for(let i=0;i<=6;i++){const p=P[i];i?g.lineTo(p[0],p[1]+.6):g.moveTo(p[0],p[1]+.6)}g.stroke();   /* liseré froid, côté lune */
  return CFS[key]={c,w,h}}
function plancheCale(x,y,a,L,al){const s=cfPlanche(L);ctx.save();ctx.translate(x,y);ctx.rotate(a);if(al!=null)ctx.globalAlpha*=al;ctx.drawImage(s.c,-s.w/2,-s.h/2,s.w,s.h);ctx.restore()}
/* clou forgé : origine = pied (dans le bois), direction +x ; lit = le fer chauffe avant le coup (même instant que la lueur d'avant) */
function cfPoly(P,col){ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<P.length;i+=2)i?ctx.lineTo(P[i],P[i+1]):ctx.moveTo(P[i],P[i+1]);ctx.closePath();ctx.fill()}
function clouCale(x,y,a,lit){const T=CALE_FX,F=T.fer,C=T.chaud;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(1.2,1.2);
  cfPoly([-1,-4.6,9,-3.6,21,-2,28,.4,20,2.4,9,4.2,-1,5],F[0]);   /* fût, face dans l'ombre */
  cfPoly([-1,-4.6,9,-3.6,21,-2,28,.4,19,.2,8,-.4,-1,-.2],F[2]);  /* face éclairée */
  cfPoly([1,-4.2,9,-3.4,20,-1.8,24,-.8,9,-2.2,1,-2.8],F[3]);
  ctx.fillStyle='#c08a60';ctx.fillRect(6,-1.6,1.6,1.3);ctx.fillRect(13,.9,1.4,1.1);ctx.fillStyle=F[0];ctx.fillRect(10,-2.6,1.5,1.1);   /* piqûres de rouille */
  cfPoly([-6,-8.4,.6,-7.4,1.4,7.6,-5.4,8.4,-7,2],F[1]);cfPoly([-6,-8.4,.6,-7.4,.9,-2.4,-6.6,-3],F[2]);   /* tête martelée */
  ctx.strokeStyle=T.ferRim;ctx.lineWidth=1.1;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-5.6,-8);ctx.lineTo(.4,-7.2);ctx.moveTo(3,-3.9);ctx.lineTo(23,-1.2);ctx.stroke();
  if(lit>0){const o=ctx.globalAlpha;ctx.globalAlpha=o*lit;   /* le fer chauffe de la pointe vers la tête : aplats, sans halo */
    cfPoly([4,-4,9,-3.6,21,-2,28,.4,20,2.4,9,4.2,4,4.6],C[0]);cfPoly([11,-3,21,-1.8,28,.4,20,2,11,3],C[1]);cfPoly([18,-1.4,28,.4,19,1.5],C[2]);
    const e=T.clou.eclat*lit,q=e*.24;cfPoly([28,.4-e,28+q,.4-q,28+e,.4,28+q,.4+q,28,.4+e,28-q,.4+q,28-e,.4,28-q,.4-q],C[2]);ctx.globalAlpha=o}
  ctx.restore()}
/* éclats : échardes de bois qui partent, tournent et retombent (les éclats dorés d'un clou paré restent en ambre) */
function sparkM(x,y,k,n,d,col,seed){if(k<=0||k>=1)return;const T=CALE_FX,or=col==='#ffd6a0',e=1-(1-k)*(1-k),a0=1-k*k;ctx.save();ctx.globalAlpha*=a0;
  for(let i=0;i<n;i++){const a=(i*2.399+seed)%(Math.PI*2),r=d*e*(.45+((i*7+seed)%10)/18),px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.8+k*k*T.copeau.g,l=T.copeau.len[0]+((i*5+seed)%7)/7*(T.copeau.len[1]-T.copeau.len[0]),w=1.2+(i%3)*.5,rot=a+k*(i%2?5:-4);
    ctx.save();ctx.translate(px,py);ctx.rotate(rot);cfPoly([-l,0,-l*.2,-w,l,0,-l*.1,w],or&&i%3===0?T.chaud[1]:i%3===1?T.frais[1]:i%3===2?T.frais[0]:T.bois[3]);ctx.restore()}
  ctx.restore()}
/* le trou laissé dans le pont par la planche arrachée : il s'ouvre quand le harpon la rappelle (hp.rc) et se referme avec le sort */
function trouCale(hp){const T=CALE_FX,Z=T.trou,P=PLANK,u=gt-hp.rc;if(u<0)return;const k=clamp(u/Z.in,0,1)*(1-clamp((gt-hp.p2-.7+Z.out)/Z.out,0,1));if(k<=0)return;const L=P.len,x=P.q.x,y=P.q.y+3,r=cfR(91);
  ctx.save();ctx.globalAlpha*=k;ctx.translate(x,y);const pts=[];for(let i=0;i<=10;i++)pts.push(-L/2+L*i/10,-2.2-r()*1.4);for(let i=10;i>=0;i--)pts.push(-L/2+L*i/10+(r()-.5)*5,Z.prof*(.6+.4*Math.sin(i/10*Math.PI))+r()*1.5);
  cfPoly(pts,'#04080b');ctx.strokeStyle='rgba(180,245,222,.2)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-L*.34,3.4);ctx.lineTo(-L*.08,3.9);ctx.moveTo(L*.1,3.2);ctx.lineTo(L*.3,3.6);ctx.stroke();   /* l'eau de cale au fond */
  for(const sx of[-1,1]){cfPoly([sx*L/2,-3,sx*(L/2-11),-.5,sx*(L/2-3),1.5,sx*(L/2-14),3.5,sx*L/2,5],T.frais[0]);cfPoly([sx*L/2,-2,sx*(L/2-8),0,sx*L/2,1.5],T.frais[1])}
  ctx.restore()}
/* manille au bout de la chaîne du plafond ; hot = elle chauffe pendant l'annonce (remplace le halo) */
function manilleCale(x,y,hot){const T=CALE_FX,F=T.fer,C=T.chaud;ctx.save();ctx.translate(x,y);ctx.lineCap='round';
  const ring=(col,w,dx,dy)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.ellipse(dx,5+dy,6.2,8.6,0,0,Math.PI*2);ctx.stroke()};
  ring(F[0],5.4,0,1);ring(F[2],3.6,0,0);ctx.strokeStyle=F[3];ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(0,5,6.2,8.6,0,3.5,5.4);ctx.stroke();ctx.strokeStyle=T.ferRim;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(.8,4.6,7.6,10,0,5.2,6.4);ctx.stroke();
  if(hot>0){const o=ctx.globalAlpha;ctx.globalAlpha=o*hot;ring(C[0],3.6,0,0);ctx.strokeStyle=C[1];ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(0,5,6.2,8.6,0,.3,2.9);ctx.stroke();
    const e=T.clou.eclat*hot,q=e*.24,cy=13.6;cfPoly([0,cy-e,q,cy-q,e,cy,q,cy+q,0,cy+e,-q,cy+q,-e,cy,-q,cy-q],C[2]);ctx.globalAlpha=o}
  ctx.restore()}
function drawRafter(){const r1=S.threats.find(t=>t.k==='rafter'&&t.n===1),r2=S.threats.find(t=>t.k==='rafter'&&t.n===2);if(!r1||!r2)return;
  if(S.threats.some(t=>t.k==='dchain'&&!t.done&&t.t0<r1.t0))return;   // a chain falls first: the plank scheduled after it is not shown yet
  if(gt<r1.t0||gt>r2.ti+.4)return;
  let x,y,a=-.15,al=1;
  if(gt<r1.ti){const s0=r1.t0+.15,k=ein(clamp((gt-s0)/(r1.ti-s0),0,1));x=mqX(lerp(220,354,k));y=mqY(lerp(30,255,k));a=lerp(.7,-.15,k);al=clamp((gt-r1.t0)/.12,0,1)}
  else if(gt<r2.ti){const k=clamp((gt-r1.ti)/(r2.ti-r1.ti),0,1);x=mqX(lerp(354,338,k));y=mqY(lerp(255,279,ein(k))-Math.sin(Math.PI*k)*52)}
  else{const k=clamp((gt-r2.ti)/.35,0,1);x=mqX(338+20*k);y=mqY(lerp(279,394,ein(k)));al=1-clamp((gt-r2.ti-.2)/.15,0,1)}
  if(!r1.cr){r1.cr=1;MUSIC.fx('crackRun')}
  for(const r of[r1,r2])if(gt>=r.ti&&!r.bf){r.bf=1;MUSIC.fx('chunk');burst(HX+30,r.n===1?HY-60:HY-30,r.res==='ok'?14:8,'#cdb69a',5,.4,.3)}
  const sh=gt<r1.ti?r1:gt<r2.ti?r2:null,lit=sh?lueurM(sh.ti):0;
  ctx.save();ctx.globalAlpha*=al;plancheCale(x,y,a,190);ctx.save();ctx.translate(x,y);ctx.rotate(a);for(const u of[-.34,.02])clouCale(u*190,10,Math.PI/2+.38,lit);ctx.restore();ctx.restore();
  sparkM(mqX(284),mqY(308),(gt-r1.ti)/.3,14,52,'#ffd6a0',41);sparkM(mqX(274),mqY(330),(gt-r2.ti)/.3,16,58,'#ffd6a0',43)}
/* a nail lights up .35 s before its shock (maquette `lueur`) */
const lueurM=ti=>gt>=ti-N_LEAD&&gt<ti+.06?clamp(.4+.6*(gt-ti+N_LEAD)/N_LEAD,0,1):0;
const N_LEAD=HARPOON_FX.nail.lead;
/* a board, from the maquette (`planche`) in the colours of the hold: dark slab, cold rim light, teal patina; centred on (x, y), angle a, length L */
/* a nail fixed in a board (maquette `clouFixe`), rusted iron with a cold edge like the bells of the hold; lit = glow before the shock. Origin = foot of the nail, angle = its direction */
/* the plank torn out by the harpoon: stuck in the wood with the harpoon, then flown at the Watcher (upper then lower block), broken after the second */
function drawPlank(){
  for(const hp of S.threats){if(hp.k!=='hpOut'||gt<hp.ti+.2||gt>hp.p2+.7)continue;
    const P=PLANK,q=plankPos(hp,gt),an=plankAng(hp,gt),cs=Math.cos(an),sn=Math.sin(an),L=P.len,dt=gt-hp.p2,pk=S.threats.filter(o=>o.k==='plank'&&o.hp===hp);
    if(!hp.sf2){hp.sf2=1;burst(P.q.x,P.q.y,10,'#cdb69a',4,.5,.3);burst(P.q.x,P.q.y,8,'#c9a07a',3,.4,.3);MUSIC.fx('chunk')}
    if(gt>=hp.rc&&!hp.rf){hp.rf=1;S.shake=Math.max(S.shake,5);MUSIC.fx('crackRun')}
    if(gt>=hp.rc&&dt<=0)ell(q.x+12,GY+3,34,4,'rgba(0,0,0,.3)');
    trouCale(hp);if(dt<.1)plancheCale(q.x,q.y,an,L,clamp((gt-hp.ti-.2)/CALE_FX.entree,0,1));
    else{const u=clamp((dt-.1)/.4,0,1),al=1-u*u;   // after the second shock the board breaks in two
      for(const d of[-1,1]){const cx=q.x-18*u+d*8*u,cy=q.y+d*38+110*u*u,a2=P.ang2+d*u*1.6;plancheCale(cx,cy,a2,70,al)}}
    // two rusty nails fixed on the face turned towards the Watcher (upper one first, then the lower one); each lights up just before its shock
    if(dt<.1)for(const th of pk){const N=HARPOON_FX.nail,ux=(th.n===1?-1:1)*N.off*L;
      if(th.done&&gt-th.okT>.25&&gt>hp.p2)continue;
      {ctx.save();ctx.translate(q.x,q.y);ctx.rotate(an);clouCale(ux,-11,-Math.PI/2,th.done?0:lueurM(th.ti));ctx.restore()}}
    sparkM(P.q.x,P.q.y,(gt-hp.ti-.2)/.4,14,60,'#c9a07a',3);sparkM(P.q.x,P.q.y,(gt-hp.rc)/.45,22,90,'#c9a07a',9);   // maquette: copeaux at the planting and at the tear
    for(const th of pk)sparkM(mqX(th.n===1?252:255),mqY(th.n===1?308:384),(gt-th.ti)/.3,th.n===1?14:16,th.n===1?52:58,'#ffd6a0',th.n===1?31:37);
    for(const th of pk)if(th.done&&gt-th.okT<.12&&!th.bf){th.bf=1;burst(HX+30,th.n===1?HY-60:GY-50,th.res==='ok'?14:8,'#cdb69a',5,.4,.3)}
    for(const th of pk)if(th.done&&th.res==='ok'){const u=(gt-th.okT)/.2;   // the guard turned to the back: its arc of light (maquette: hits `dos`)
      if(u>=0&&u<1){ctx.save();ctx.globalAlpha=1-u;ctx.strokeStyle='rgb(255,226,150)';ctx.lineWidth=8*(1-.5*u);ctx.beginPath();ctx.arc(HX-18,HY-6,66+10*u,Math.PI-.58,Math.PI+.58);ctx.stroke();ctx.restore()}}}}
/* look of the falling chain of the Elder's glas, visual only (provisional values): lighter chain and end link, dark outline, pale rim, shadow on the ground (same grammar as the board) */
const DCHAIN_FX={chain:'#8a6a48',link:'#4a3320',outline:'rgba(18,12,8,.9)',outW:9,rim:'rgba(200,160,110,.45)',rimW:1.5,rimDx:3,tell:.35,enter:.4,tellY:90,swSpd:14,swAmp:6,shadow:{rx0:14,rx:26,ry0:3,ry:3,a0:.12,a:.33}};
/* a chain falling from the ceiling on the Watcher (between two glas): one block */
function drawDChain(){
  for(const th of S.threats){if(th.k!=='dchain'||gt<th.t0)continue;
    const u=clamp((gt-th.t0)/(th.ti-th.t0),0,1),FT=DCHAIN_FX.tell,k=u<FT?0:ein((u-FT)/(1-FT)),sw=Math.sin(gt*DCHAIN_FX.swSpd)*DCHAIN_FX.swAmp*(1-k),x=HX+16+sw,y=u<FT?lerp(-30,DCHAIN_FX.tellY,eout(clamp(u/(FT*DCHAIN_FX.enter),0,1))):lerp(DCHAIN_FX.tellY,HY-70,k),al=th.done?Math.max(0,1-(gt-th.okT)/.4):1,y1=th.done&&th.res==='ok'?lerp(HY-70,GY-6,eio(clamp((gt-th.okT)/.4,0,1))):y;
    const F=DCHAIN_FX;
    if(!th.done&&k>0)ell(x,GY+3,F.shadow.rx0+F.shadow.rx*k,F.shadow.ry0+F.shadow.ry*k,`rgba(0,0,0,${F.shadow.a0+F.shadow.a*k})`);   // shadow on the ground, grows as the chain comes down (like the board)
    ctx.save();ctx.globalAlpha*=al;ctx.lineCap='round';
    CALE.chaine(ctx,[[x+6,-40],[x+4,lerp(-40,y1,.35)],[x+2,lerp(-40,y1,.65)],[x,y1]],Math.max(4,Math.round(Math.hypot(6,y1+40)/11)),6.5,'#4a2c24','#a06a50');   // the chains of the hold (same links as the bells)
    manilleCale(x,y1,th.done?0:clamp(u/(FT*F.enter),0,1));   // warning: it hangs at the top, swaying, and its shackle heats up (no halo)
   ctx.restore();
    if(th.done&&!th.bf){th.bf=1;burst(HX+20,HY-60,10,'#b9a48c',4,.4,.3)}}}
/* the blocked glas sent back at the Elder: an echo from the Watcher's bell to the Elder's head bell */
function echoWave(x0,y0,x1,y1,u,a,sc){const x=lerp(x0,x1,eout(u)),y=lerp(y0,y1,eout(u)),ang=Math.atan2(y1-y0,x1-x0);
  ctx.save();ctx.translate(x,y);ctx.rotate(ang);for(let i=0;i<3;i++){ctx.strokeStyle=`rgba(255,244,200,${(.75-i*.2)*a})`;ctx.lineWidth=4-i;ctx.beginPath();ctx.ellipse(-i*14,0,(14+i*4)*sc,(50+i*12)*sc,0,-Math.PI*.45,Math.PI*.45);ctx.stroke()}ctx.restore()}
const headPos=()=>S.kingHead||{x:694,y:GY-204};
function drawEchoes(){
  if(!S.echoes||!S.echoes.length)return;S.echoes=S.echoes.filter(e=>gt-e.t0<1);
  for(const e of S.echoes){const age=gt-e.t0,u=clamp(age/.6,0,1),h=headPos();
    if(u<1)echoWave(e.x,e.y,h.x-30,h.y,u,1,.8);
    else{const q=(age-.6)/.4;ctx.strokeStyle=`rgba(255,244,200,${.7*(1-q)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,20+60*q,0,Math.PI*2);ctx.stroke()}}}
/* ---- counters of the Elder (S.cnt.k === 1; S.cnt.spell = the last spell of the series), drawn by drawCounter ---- */
/* a ray along the ground from the Watcher to the Elder's foot: it splits the wave and bursts there */
function groundRay(k,u,a,dy){const x0=HX+36,x1=640,x=lerp(x0,x1,u),y=GY-3+dy;
  ctx.strokeStyle=`rgba(255,244,190,${a})`;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x0,y);ctx.lineTo(x,y);ctx.stroke();glow(x,y,46,'rgba(255,244,190,.9)',.7*a);
  if(u>=1)for(let i=0;i<5;i++){const s=(i-2)*16,h=(34+(i%2)*22)*a;ctx.strokeStyle=`rgba(255,226,150,${a})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x1+s,GY);ctx.lineTo(x1+s*1.5,GY-h);ctx.stroke()}}
function counterKing(k){
  const c=S.cnt,sp=c.spell,u=clamp((k-.12)/.3,0,1),a=1-clamp((k-.42)/.4,0,1),A={x:S.orbX,y:S.orbY},bx=S.orbX+24,by=S.orbY-30,h=headPos();
  if(sp==='finish'){
    const F=SP.finish,T=gt-c.t,n=F.strikes,p=clamp(T/finishAt(n-1),0,1),FX=FINISH_FX.rows;
    if(n>1&&T>finishAt(n-2)&&T<finishAt(n-1))fadeAll(FINISH_FX.hold*sm01((T-finishAt(n-2))/(finishAt(n-1)-finishAt(n-2))));   // the held breath: the hall darkens, the thread trembles, then the last resonance releases it
    // the Watcher's bell, charged with Lumen, and the Elder's bell answer each other: a trembling thread between them, rings at each strike (stronger and stronger)
    glow(bx,by,40+50*p,'rgba(150,255,235,.9)',.35+.5*p);glow(h.x,h.y,40+60*p,'rgba(255,226,170,.9)',.2+.5*p);
    ctx.strokeStyle=`rgba(230,250,240,${.25+.4*p})`;ctx.lineWidth=1.5+2*p;ctx.beginPath();for(let i=0;i<=24;i++){const q=i/24,x=lerp(bx,h.x,q),y=lerp(by,h.y,q)+Math.sin(q*30+gt*40)*(2+10*p)*Math.sin(Math.PI*q);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke();
    for(let i=0;i<n;i++){const age=T-finishAt(i);if(age<0||age>.7)continue;const g=.4+.6*i/(n-1),R=FX[Math.min(i,FX.length-1)],u=age/.7,r=R[3]*eout(u),al=(1-u)*g;   // each resonance bigger than the last (FINISH_FX)
      ctx.strokeStyle=`rgba(255,244,200,${al})`;ctx.lineWidth=(3+5*g)*(1-u)+1;ctx.beginPath();ctx.arc(bx,by,r*.6,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(h.x,h.y,r,0,Math.PI*2);ctx.stroke();
      if(age<.5)glowC(h.x,h.y,R[1]*(1+age),'255,226,170',R[2]*(1-age/.5))}
    return}
  // the other ripostes (maquette A15, RIP '1|...' and RAGE): the gold of the lantern climbs to the Elder's weak point at the usual hit moment (hk = hitAt / dur, the game's timing);
  // the flight of the light is the maquette's own, played in the game's window (kk = the maquette's k: 0 when it leaves, .8 when it strikes)
  const hk=c.hitAt/c.dur,kk=(k-.12)/(hk-.12)*.8,H=heartPos(),Tp=S.kingTop||{x:664,y:GY-252};
  if(sp==='harpoon'){   // gold climbs the chain: iron, shaft, fist, then the arm up to the heart (zigzag, like the maquette's current)
    const tp=S.harpTip,hd=S.harpHand;
    if(tp&&hd&&k>.04&&k<hk+.3){const cu=clamp((k-.1)/(hk-.1),0,1),fa=1-clamp((k-hk)/.3,0,1),sd=(k*12|0)/12,P=[tp,hd,{x:H.x-84,y:H.y-40},H];
      if(k<.14)bolt(A.x,A.y,tp.x,tp.y,sd,`rgba(190,245,255,${.9*fa})`,3);
      let rest=cu*(Math.hypot(hd.x-tp.x,hd.y-tp.y)+Math.hypot(P[2].x-hd.x,P[2].y-hd.y)+Math.hypot(H.x-P[2].x,H.y-P[2].y)),ex=tp.x,ey=tp.y;
      for(let i=0;i<3&&rest>0;i++){const L=Math.hypot(P[i+1].x-P[i].x,P[i+1].y-P[i].y)||1,f=Math.min(1,rest/L);ex=lerp(P[i].x,P[i+1].x,f);ey=lerp(P[i].y,P[i+1].y,f);
        bolt(P[i].x,P[i].y,ex,ey,sd+i*.37,`rgba(255,236,170,${.95*fa})`,3.5);bolt(P[i].x,P[i].y,ex,ey,sd+i*.37+.11,`rgba(255,255,255,${.7*fa})`,1.4);rest-=L}
      glow(ex,ey,38,'rgba(255,236,170,.9)',.8*fa)}
    kingImpact(k,hk,H,sp);return}
  if(sp==='wave'||sp==='dwave'){   // a blade of gold runs along the deck, breaks at his feet and climbs into the heart
    const g=clamp((k-.12)/(hk-.12)/.62,0,1),a2=Math.max(a,.05);
    if(k>.12&&k<.85){goldBlade(lerp(HX+40,640,eout(g)),80*(1-g*.5),a2*(1-clamp((g-.85)/.15,0,1)));groundRay(k,g,a2,0);if(sp==='dwave'&&k>.2)groundRay(k,clamp((k-.2)/.3,0,1),a2,-7)}
    arcLight(640,GY-6,610,GY-150,H.x,H.y,clamp((kk-.35)*2.2,0,1.25),7);
    kingImpact(k,hk,H,sp);return}
  if(sp==='lame'){   // rage counter of « Lame de fond » (its own, amber): charge at the lantern, silence, surge; the Watcher sends a blade of amber back along the deck, it breaks at his feet and climbs into the heart, then the apotheosis
    const Z=KING_K,AM='255,176,70',s=(k-Z.surge[0])/(Z.surge[1]-Z.surge[0]),g=clamp((k-.12)/(hk-.12)/.62,0,1);
    chargeFx(k,Z.charge[0],Z.charge[1],A.x,A.y,.5);
    if(s>0&&s<1){ctx.strokeStyle=`rgba(255,190,90,${1-s})`;ctx.lineWidth=22*(1-s)+2;ctx.beginPath();ctx.ellipse(A.x,A.y,40+760*eout(s),30+520*eout(s),0,0,Math.PI*2);ctx.stroke();glowC(A.x,A.y,320*(1-s)+40,'255,214,150',1-s)}
    if(k>.12&&k<.85){const a2=Math.max(a,.05),ex=1-clamp((g-.85)/.15,0,1);goldBlade(lerp(HX+40,640,eout(g)),150*(1-g*.35),a2*ex);goldBlade(lerp(HX+40,640,eout(clamp(g-.1,0,1)))-60,100*(1-g*.35),a2*ex*.7);groundRay(k,g,a2,0)}
    arcLight(640,GY-6,610,GY-150,H.x,H.y,clamp((kk-.35)*2.2,0,1.25),8,AM);
    kingImpact(k,hk,H,sp);apotheoseFx(k,hk,Z.end,H.x,H.y,true);return}
  if(sp==='rust'){   // rage counter: charge at the lantern (room darkens), silence, surge, a flash tears the cloud and goes through to the heart, then the apotheosis (chargeFx / apotheoseFx of 44)
    const Z=KING_K,fl=k>Z.surge[0]?clamp(1-(k-Z.surge[0])/.15,0,1):0;
    chargeFx(k,Z.charge[0],Z.charge[1],A.x,A.y,.62);
    const s=(k-Z.surge[0])/(Z.surge[1]-Z.surge[0]);
    if(s>0&&s<1){ctx.strokeStyle=`rgba(255,226,140,${1-s})`;ctx.lineWidth=22*(1-s)+2;ctx.beginPath();ctx.ellipse(A.x,A.y,40+760*eout(s),30+520*eout(s),0,0,Math.PI*2);ctx.stroke();glowC(A.x,A.y,320*(1-s)+40,'255,250,225',1-s)}
    if(fl>0){const g=ctx.createRadialGradient(HX,GY-90,0,HX,GY-90,RUST_HALO);for(let i=0;i<=10;i++)g.addColorStop(i/10,`rgba(255,248,220,${.55*fl*(1-halo(i/10))})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}   // the flash, as a halo (the veil round the Watcher is torn)
    if(kk>0&&kk<.5){const e=eout(kk*2);ctx.strokeStyle=`rgba(255,226,140,${1-kk*2})`;ctx.lineWidth=14*(1-kk*2)+1;ctx.beginPath();ctx.ellipse(A.x,A.y,800*kk,520*kk,0,0,Math.PI*2);ctx.stroke()}
    arcLight(A.x,A.y,490,200,H.x,H.y,clamp((kk-.25)*1.8,0,1.25),9);
    kingImpact(k,hk,H,sp);apotheoseFx(k,hk,Z.end,H.x,H.y,true);return}
  // sweep (anchor combo): the little bell of the staff rings, its rings run to the anchor and make the head vibrate (maquette: RIP '1|Combo de l'ancre')
  if(k>.1&&k<.8){const env=1-clamp((k-.1)/.7,0,1);ctx.save();ctx.translate(bx,by);ctx.rotate(Math.sin(gt*55)*.45*env);ctx.fillStyle=`rgba(255,236,170,${.35+.65*env})`;
    ctx.beginPath();ctx.moveTo(-9,6);ctx.quadraticCurveTo(-9,-8,0,-10);ctx.quadraticCurveTo(9,-8,9,6);ctx.closePath();ctx.fill();ctx.restore()}
  if(kk>0)for(let i=0;i<4;i++){const q=kk*1.4-i*.18;if(q>0&&q<1){ctx.strokeStyle=`rgba(255,226,150,${1-q})`;ctx.lineWidth=6*(1-q)+1;ctx.beginPath();ctx.ellipse(A.x,A.y,430*q,300*q,0,0,Math.PI*2);ctx.stroke()}}
  glowC(Tp.x,Tp.y,110,'255,226,150',smooth01(kk,.55,.2)*(1-smooth01(kk,.9,.3)));
  kingImpact(k,hk,Tp,sp);
}
/* rage counter of the Elder: windows in the riposte's own k scale (same idea as ECHO_K of the Voice; the riposte lasts as long as before) */
const KING_K={charge:[0,.1],surge:[.1,.17],end:.95};
const heartPos=()=>S.kingHeart||{x:688,y:GY-192};
const smooth01=(t,a,d)=>{const u=clamp((t-a)/d,0,1);return u*u*(3-2*u)};
/* the strike on his weak point (maquette impactBoss): glow, sparks, ring, then a rain of rust from the joint; k = riposte, hk = hit moment */
/* the Elder's riposte impact, made heavier (decision of 1 Dec 2026, KING_HIT): warmer and wider amber, gold cracks that run over the heart and stay `crack` s,
   the head bell rings (3 arcs, `rings` s), a burst of rust flakes; per spell a touch of its own (harpoon: lightning on the arm; sweep: the head bell rings first;
   wave / Lame de fond: a spray of water at his feet). Visual and sound only. */
const KING_HIT={glow:220,crack:.9,rings:.8,rust:22};
function kingHitPlus(k,hk,p,sp){const c=S.cnt,e=(k-hk)*c.dur;if(e<0)return;const Z=KING_HIT,h=S.kingHead||{x:694,y:GY-204};
  const g=1-clamp(e/Z.crack,0,1);if(g>0){ctx.save();ctx.lineJoin='miter';[[[-4,-46],[6,-28],[-6,-12],[4,0]],[[-44,-14],[-26,-12],[-16,0],[0,0]],[[40,-24],[26,-12],[28,0],[10,4],[0,0]],[[0,0],[12,22],[6,34]]].forEach(L=>{
    [[7,`rgba(255,214,110,${.4*g})`],[3,`rgba(255,233,160,${g})`],[1.1,`rgba(255,251,234,${g})`]].forEach(([w,col])=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();L.forEach(([x,y],i)=>i?ctx.lineTo(p.x+x,p.y+y):ctx.moveTo(p.x+x,p.y+y));ctx.stroke()})});ctx.restore()}
  const r=e/Z.rings;if(r<1)for(let i=0;i<3;i++){const q=r*1.3-i*.15;if(q<=0||q>=1)continue;ctx.strokeStyle=`rgba(255,236,190,${.85*(1-q)})`;ctx.lineWidth=5*(1-q)+1;ctx.beginPath();ctx.arc(h.x,h.y-10,30+120*q,Math.PI*.12,Math.PI*.88,true);ctx.stroke()}
  if(!c.kh){c.kh=1;burst(p.x,p.y,Z.rust,'#c47046',7,.9,.35);burst(p.x,p.y,14,'#ffe2a0',9,.6,.2);
    if(sp==='wave'||sp==='dwave'||sp==='lame')burst(660,GY,30,'#dffcf4',8,.8,.4);if(sp==='harpoon')burst(p.x-60,p.y-30,16,'#bfeaff',8,.5,.2)}}
function kingImpact(k,hk,p,sp){const u=(k-hk)/.55;kingHitPlus(k,hk,p,sp);if(u>0&&u<1)glowC(p.x,p.y,KING_HIT.glow*(.5+u),'255,190,110',.7*(1-u));
  if(u>0&&u<1){glowC(p.x,p.y,150*(.4+u),'255,226,150',1-u);ctx.lineCap='round';
    for(let i=0;i<22;i++){const a=(i*2.399+9)%(Math.PI*2),r=130*eout(u)*(.45+((i*7+9)%10)/18),y0=p.y+Math.sin(a)*r*.8+u*u*24;ctx.strokeStyle=`rgba(255,243,196,${1-u})`;ctx.lineWidth=2.4*(1-u)+.4;
      ctx.beginPath();ctx.moveTo(p.x+Math.cos(a)*r,y0);ctx.lineTo(p.x+Math.cos(a)*(r+9*(1-u)),p.y+Math.sin(a)*(r+9*(1-u))*.8+u*u*24);ctx.stroke()}
    ctx.strokeStyle=`rgba(255,226,150,${1-u})`;ctx.lineWidth=5*(1-u)+1;ctx.beginPath();ctx.ellipse(p.x,p.y,20+130*eout(u),14+90*eout(u),0,0,Math.PI*2);ctx.stroke()}
  const r=(k-hk-.1)/.9;if(r>0&&r<1){ctx.save();ctx.globalCompositeOperation='source-over';for(let i=0;i<16;i++){ctx.fillStyle=`rgba(196,112,70,${1-r})`;ctx.beginPath();ctx.arc(p.x+((i*47)%180-90)*.6,p.y+r*r*(120+(i*31)%140),1.5+(i%3),0,Math.PI*2);ctx.fill()}ctx.restore()}}
/* a band of gold along a quadratic curve, head at q (maquette arcP): halo, body, white core, glow at the head */
function arcLight(x0,y0,mx,my,x1,y1,q,w,rgb='255,226,150'){if(q<=0||q>=1.25)return;const k1=clamp(q,0,1),k0=clamp(q-.28,0,1),pt=u=>({x:(1-u)*(1-u)*x0+2*(1-u)*u*mx+u*u*x1,y:(1-u)*(1-u)*y0+2*(1-u)*u*my+u*u*y1});
  ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();for(let i=0;i<=14;i++){const p=pt(lerp(k0,k1,i/14));i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}
  ctx.strokeStyle=`rgba(${rgb},.3)`;ctx.lineWidth=w*2.6;ctx.stroke();ctx.strokeStyle=`rgb(${rgb})`;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=w*.35;ctx.stroke();
  const h=pt(k1);glowC(h.x,h.y,40,rgb,.9)}
/* three gold crests, the wave of the Watcher sent back along the deck (maquette vagueOr) */
function goldBlade(x,h,a){if(a<=0||h<2)return;ctx.save();ctx.translate(x,0);ctx.scale(-1,1);lameOn(ctx,GY,h*.2,h*.9,a,gt,'amber');ctx.restore();   // it runs towards the Elder: crest turned to the right (mirrored)
  glowC(x,GY-20,80,'255,226,150',.5*a)}   // the wave of the Watcher sent back: the living wave, in amber
/* one-shot sounds of the Elder's counters, and the strikes of the Finish */
function kingCounterFx(c){
  const k=(gt-c.t)/c.dur;
  if(c.spell==='finish'){const F=SP.finish;while((c.fi||0)<F.strikes&&gt-c.t>=finishAt(c.fi||0)){const i=c.fi||0;c.fi=i+1;const R=FINISH_FX.rows[Math.min(i,FINISH_FX.rows.length-1)],h=headPos();S.shake=Math.max(S.shake,R[0]);S.flashHit=Math.max(S.flashHit||0,R[5]);burst(h.x,h.y,R[4],'#ffe9b0',5+2*i,.6+.12*i,.3);MUSIC.fx(i===F.strikes-1?'bellHit':'bellChime')}return}
  const sp=c.spell,fx={harpoon:'thunder',sweep:'bellChime',rust:'bellChime',lame:'bellChime',wave:'plant',dwave:'plant'}[sp];
  if(k>=.12&&!c.s1){c.s1=1;if(fx)MUSIC.fx(fx)}
  if(sp==='rust'&&k>=KING_K.surge[0]&&S.rust){S.rust.won=1;if(S.rust.clr==null)S.rust.clr=gt}   // the flash: his half stays clear from now on
  if(sp==='dwave'&&k>=.2&&!c.s2){c.s2=1;MUSIC.fx('plant')}
  const hk=c.hitAt/c.dur;
  if(k>=hk&&!c.s3){c.s3=1;S.kingHitT=gt;S.shake=Math.max(S.shake,sp==='rust'||sp==='lame'?20:10);   // the riposte strikes: he rocks back (drawBoss1), the screen shakes (maquette: 10, rage 20)
    const e=sp==='sweep'?(S.kingTop||{x:664,y:GY-252}):heartPos();burst(e.x,e.y,12,'#e6f8f2',5,.5,.3)}}
/* the rust cloud (rage 1): red dust over the hold until the ship collapses. It hides the scenery and the Elder himself, never the
   block signal: the attacks are drawn over it, and it thins out around the Watcher (clear round him during the rage-1 counter) */
const RUSTP=(()=>{const R=mulberry(57);return[...Array(26)].map(()=>({x:R()*W,y:R()*GY,r:60+R()*90,v:(R()-.5)*14,o:R()*6}))})();
/* how far the Watcher's half of the screen is cleared (0..1): from the flash of the rage-1 counter on, for good (until the ship collapses) */
const rustClear=()=>S.rust&&S.rust.clr!=null?eio(clamp((gt-S.rust.clr)/.35,0,1)):0;
function drawRust(){const R=S.rust;if(!R||gt<R.t0)return;
  if(gt>=R.st&&!R.sf){R.sf=1;S.shake=Math.max(S.shake,14);MUSIC.fx('rumble');MUSIC.fx('chainSlip')}   // the hull is struck
  const a=clamp((gt-R.st)/(R.tc-R.st),0,1)*rustDens(),front=lerp(-40,H+60,eout(clamp((gt-R.st)/(R.tc-R.st+.5),0,1)));
  // counter of rage 1: the staff raised, the cloud thins out round the Watcher only (and comes back)
  const cl=rustClear(),
        near=(x,y)=>1-cl*(1-halo(Math.hypot(x-HX,y-(GY-90))/RUST_HALO));   // the cleared halo round the Watcher (soft edge)
  ctx.save();
  if(gt>=R.st&&gt<R.tc+.8){const am=7*Math.max(0,1-(gt-R.st)/(R.tc-R.st+.8));for(const x of[120,330,540,830])CALE.chaine(ctx,[[x,-10],[x+Math.sin(gt*37+x)*am*.3,50],[x+Math.sin(gt*37+x)*am*.7,100],[x+Math.sin(gt*37+x)*am,150+(x%3)*40]],Math.round((160+(x%3)*40)/11),6,'#4a2c24','#a06a50')}   // the chains tremble
  for(let x=0;x<W;x+=40){const k=near(x+20,GY-90),g=ctx.createLinearGradient(0,front-160,0,front);g.addColorStop(0,`rgba(110,40,18,${.62*a*k})`);g.addColorStop(1,'rgba(110,40,18,0)');ctx.fillStyle=g;ctx.fillRect(x,0,40,front)}
  for(const p of RUSTP){const x=(p.x+gt*p.v+W)%W,k=clamp((front-p.y)/90,0,1)*near(x,p.y);const rg=ctx.createRadialGradient(x,p.y,4,x,p.y,p.r);rg.addColorStop(0,`rgba(150,62,28,${.45*a*k})`);rg.addColorStop(1,'rgba(120,45,20,0)');ctx.fillStyle=rg;ctx.fillRect(x-p.r,p.y-p.r,p.r*2,p.r*2)}
  {const g=ctx.createRadialGradient(700,GY-150,20,700,GY-150,240);g.addColorStop(0,`rgba(96,36,16,${.55*a})`);g.addColorStop(1,'rgba(96,36,16,0)');ctx.fillStyle=g;ctx.fillRect(440,GY-400,520,420)}   // the Elder himself hardly shows in it
  for(let i=0;i<40;i++){const x=(i*97+gt*20)%W,y=(i*53+gt*40)%Math.max(front,1);ctx.fillStyle=`rgba(200,110,60,${.5*a*near(x,y)})`;ctx.fillRect(x,y,1.6,1.6)}
  ctx.restore()}
/* the same cloud over the Watcher too (called after him): he is covered like the rest. Only the rage-1 counter reveals a halo of light round him
   (a flash, then a soft-edged clear zone, `RUST_HALO`) which stays; the Elder stays in the rust until the ship collapses */
function drawRustHaze(){const R=S.rust;if(!R||gt<R.st)return;
  /* the look of the maquette's veil (`nuage`: brown, almost opaque, in swirls) with the game's own behaviour: it grows over the same time (a), covers the Elder, and the halo of light
     round the Watcher after the rage-1 counter (cl, `near`) is the game's, and stays */
  const a=clamp((gt-R.st)/(R.tc-R.st),0,1)*rustDens(),cl=rustClear(),x=HX+64.7,y=GY-166,RR=700,near=d=>1-cl*(1-halo(d/RUST_HALO));
  const g=ctx.createRadialGradient(x,y,0,x,y,RR);
  for(let i=0;i<=24;i++){const d=i/24*RR,u=clamp((d-30)/300,0,1),k=u<.45?u/.45:(u-.45)/.55,al=u<.45?lerp(.34,.84,k):lerp(.84,.95,k),r=u<.45?104:lerp(104,72,k),gg=u<.45?lerp(42,40,k):lerp(40,28,k),bb=u<.45?lerp(22,20,k):lerp(20,16,k);
    g.addColorStop(i/24,`rgba(${r|0},${gg|0},${bb|0},${al*a*near(d)})`)}
  ctx.save();ctx.fillStyle=g;ctx.fillRect(-20,-20,W+40,H+40);
  let g_=73;const r=()=>(g_=(g_*16807)%2147483647)/2147483647;
  for(let i=0;i<34;i++){const px=((r()*1200+gt*(14+r()*30))%1200)-120,py=40+r()*420,rr=50+r()*90,q=near(Math.hypot(px-x,py-y));if(q<.02)continue;glowC(px,py,rr,i%3?'120,52,28':'176,96,58',(.38+r()*.2)*a*q)}   // swirls of the maquette
  ctx.restore()}
/* the cloud thins out at each resonance of the Finish (counter of the final blow): density left after each strike, and the time of each step; it stays at the last level until the end (S.rust.fin = start of the counter) */
const FINISH_CLOUD={levels:[.7,.45,.25,.1],ease:.25};
/* the channelled shock waves that put the Elder out (Finish): per resonance [shake, glow radius at his bell, glow opacity, ring radius (px), sparks, white flash], each bigger than the last; `hold` = darkness of the held breath
   before the last one; `fall` = the great shock when he falls (above all the others: shake, glow, rings, floor wave, sparks, white flash, duration in s, from the final blow, on into the death cinematic) */
const FINISH_FX={rows:[[4,60,.4,200,6,0],[8,85,.55,280,12,.04],[14,120,.7,380,22,.1],[22,170,.85,520,40,.18]],hold:.3,
  fall:{shake:42,glow:420,ring:900,wave:900,sparks:150,flash:.95,dur:1.1}};
const sm01=k=>{k=clamp(k,0,1);return k*k*(3-2*k)};
/* the great shock of the fall (drawn over the figures, in the fight's last instants and the first ones of the death cinematic) */
function finishFall(){if(S.phase!==1||!S.koFin||!(S.mode==='ko'||(S.cine&&S.cine.k==='out')))return;const Z=FINISH_FX.fall,tt=gt-S.koT;if(tt<0||tt>Z.dur)return;
  const u=tt/Z.dur,H=S.kingHeart||{x:700,y:GY-192};
  if(!S.koFinB){S.koFinB=true;S.shake=Math.max(S.shake,Z.shake);burst(H.x,H.y,Z.sparks,'#fff3c8',12,1.2,.3);burst(H.x,H.y,60,'#ffd890',9,1.4,.4);burst(H.x,GY,40,'#cfeee6',8,1,.35)}
  ctx.save();ctx.globalCompositeOperation='lighter';glowC(H.x,H.y,Z.glow*(.5+eout(u)),'255,236,190',(1-u)*.95);
  for(let i=0;i<3;i++){const q=clamp(u*1.15-i*.1,0,1);if(q<=0||q>=1)continue;ctx.strokeStyle=`rgba(255,244,200,${.9*(1-q)})`;ctx.lineWidth=12*(1-q)+2;ctx.beginPath();ctx.arc(H.x,H.y,Z.ring*eout(q),0,Math.PI*2);ctx.stroke()}
  ctx.strokeStyle=`rgba(210,250,240,${.8*(1-u)})`;ctx.lineWidth=7*(1-u)+1;ctx.beginPath();ctx.ellipse(H.x,GY+6,Z.wave*eout(u),Z.wave*.09*eout(u),0,0,Math.PI*2);ctx.stroke();ctx.restore();
  fadeAll(Z.flash*(1-clamp(tt/.5,0,1)),'255,248,225')}
function rustDens(){const R=S.rust;if(!R)return 1;const kc=S.cnt&&S.cnt.k===1&&S.cnt.spell==='finish'?S.cnt:null;if(kc&&R.fin==null)R.fin=kc.t;if(R.fin==null)return 1;
  const F=SP.finish,L=FINISH_CLOUD.levels;let d=1;for(let i=0;i<F.strikes;i++)d=lerp(d,L[Math.min(i,L.length-1)],eio(clamp((gt-(R.fin+finishAt(i)))/FINISH_CLOUD.ease,0,1)));return d}
const RUST_HALO=430;   // RUST_HALO = radius (px) of the halo of light round the Watcher after the rage-1 counter (provisional)
const halo=u=>{u=clamp((u-.25)/.75,0,1);return u*u*(3-2*u)};   // 0 in the core, 1 outside, smooth   // opacity of the veil over everything once the cloud is full (provisional)
/* ---- Phase III · Form I: the tower's tentacles and torn pieces ---- */
function P3(stage,f,b,final,rage){
  const T=[],BF=BEACON_FX,Q=PD(),TL=Q.tell;let t=b,sp='',side=0,cri=null;   // TL: x on the warning times (PHARE_DIFF)
  const R=88;
  // sweep (hold): lamp dark, thin cone, sweep; B = the timings (BEACON_FX.beam, or the short beam of the Morse rage)
  const beamAt=(dir,B,o)=>{const ts=t+(B.dark+B.cone)*TL*f,D=B.D*f;let s0,s1;if(dir<0){s0=(940-HX-R)/1000;s1=(940-HX+R)/1000}else{s0=(HX-R+60)/1000;s1=(HX+R+60)/1000}
    T.push(Object.assign({k:'beam',t0:t,dark:B.dark*TL*f,ts,D,dir,ta:ts+D*s0,tb:ts+D*s1,real:true,hold:true},o));t=ts+D+B.after*f;sp='beam';side=dir<0?1:0};   // o: drawing marks of the rages (low, morse), no effect on the timing
  const sweep=dir=>beamAt(dir,BF.beam);
  // bolt (tap): one lamp at a time, left then right; `tell` s of crackling round it
  const bolt=(tell,night,o)=>{const Z=BF.bolt;tell=tell==null?Z.tell*TL:tell;side=S.boltSide=1-(S.boltSide==null?1:S.boltSide);
    T.push(Object.assign({k:'bolt',t0:t,tell:tell*f,ti:t+(tell+Z.fly)*f,real:true,seed:Math.random(),side,night:night?1:0},o));t+=Z.gap*f;sp='bolt'};
  // reef spikes (tap): swirl, then three spikes "tap... tap-tap"
  const spike=()=>{const Z=BF.spike,seq=Q.spike,tl=Z.tell*TL*f,ti0=t+tl;seq.forEach(o=>{const ti=ti0+o*f;T.push({k:'spike',t0:ti-tl,ti,real:true,seed:Math.random()})});t=ti0+seq[seq.length-1]*f+Z.after*f;sp='spike'};
  const whip=()=>{T.push({k:'whip',t0:t,ti:t+.9*TL*f,side:Math.random()<.5?-1:1});t+=(.3+.9*TL)*f;sp='whip'};
  // pieces of the tower (tap): the tentacle coils, the stone cracks and throws dust, salvo of 2-3
  const chunk=()=>{const Z=BF.chunk,n=Q.salvo[0]+Math.floor(Math.random()*(Q.salvo[1]-Q.salvo[0]+1));
    for(let i=0;i<n;i++){const s=t+i*Z.gap*f;cri=RINGS[Math.floor(Math.random()*6)];T.push({k:'chunk',t0:s,tl:s+Z.dust*TL*f,ti:s+(Z.dust*TL+Z.fly)*f,ri:cri})}
    t+=((n-1)*Z.gap+Z.dust*TL+Z.fly+.25)*f;sp='chunk'};
  // the King's wave (hold), crossing the reef like the beam
  const kwave=()=>{const K=SP.kwave,ts=t+K.ts*TL*f,D=K.D*f,th={k:'kwave',t0:t,ts,D,dir:-1,ta:ts+D*(940-HX-R)/1000,tb:ts+D*(940-HX+R)/1000,real:true,hold:true};T.push(th);t=ts+D+K.after*f;sp='kwave';return th};
  // rage, the rising tide: the wave (hold), then reef spikes rise in its wake as it ebbs (taps) (kept in the rotation)
  const tide=()=>{const w=kwave(),e=w.ts+w.D,P=SP.tide;w.fx='2-lowtide';T.push({k:'spike',t0:e,ti:e+P.spike1*f,real:true,seed:Math.random(),tide:1,fx:'2-lowtide'});T.push({k:'spike',t0:e+P.gap*f,ti:e+P.spike2*f,real:true,seed:Math.random(),tide:1,fx:'2-lowtide'});t=e+P.spike2*f+P.after*f;sp='tide'};
  // rage 1, Night of the Lighthouse (refonte 1 Dec 2026, BEACON_FX.night): he dives (`dive`), black; the lamps prowl under the water and leap out one by one,
  // each lights `lit` s before its bolt (taps, as before); then a sweep skimming the water (hold) and a wall of water (new hold, crossing like the wave); he rises during the wall
  const wall=(Z,t00)=>{const ts=t+Z.ts*TL*f,D=Z.D*f;T.push({k:'wall',t0:t,ts,D,dir:-1,ta:ts+D*(940-HX-R)/1000,tb:ts+D*(940-HX+R)/1000,real:true,hold:true,night:1,dive:t00});t=ts+D+Z.after*f};
  const night=()=>{const Z=BF.night,t00=t;t+=Z.dive*f;for(let i=0;i<Q.night.n;i++)bolt(Q.night.lit,true,{dive:t00});t+=Z.calm*f;beamAt(-1,Z.sweep,{low:1,night:1,dive:t00});wall(Z.wall,t00);sp='bolt'};
  // rage 2 (Hard), Morse: flat black sea. Long = he turns whole, the beam digs the sea (hold); short = the lamps snap, a column of water rises on the Watcher (tap);
  // the columns stay up and all fall at the end of the rage (drawing only: same threats and timings as before)
  const morse=()=>{const M=BF.morse,t00=t,mk={morse:t00};for(let r=0;r<M.reps;r++)for(const g of M.seq){if(g==='L')beamAt(r%2?1:-1,M.long,mk);else{bolt(null,false,mk);t-=(BF.bolt.gap-M.gap)*f}}
    for(const th of T)th.mEnd=t+M.fall*f};
  // single spells; a combo (PHARE_COMBO) chains n different ones, one counter for the whole series
  const p0=[()=>bolt(),()=>sweep(-1),spike,whip,chunk,()=>kwave()];
  const p1=[()=>bolt(),()=>sweep(Math.random()<.5?-1:1),spike,whip,chunk,tide,()=>kwave()];
  // final rage of Part 1, Dazzle (code name): n sweeps (hold) that the Watcher absorbs; the counter sends the light back at the central lighthouse (counter3)
  // refonte 1 Dec 2026: after the sweeps he rises to his full height and pours a giant beam on the Watcher (hold `hold` s after `rise` s of rising)
  const dazzle=()=>{const Z=BF.dazzle,G_=Z.giant;for(let i=0;i<Z.n;i++)beamAt(i%2?1:-1,Z);const ta=t+G_.rise*TL*f;T.push({k:'giant',t0:t,ta,tb:ta+G_.hold,real:true,hold:true});t=ta+G_.hold+G_.after*f;sp='dazzle'};
  if(final)dazzle();
  else if(rage){(rage>1?morse:night)()}
  else if(LEARN_FIRST()){S.learn.first=true;sweep(-1)}   // learning the hold (BEACON_LEARN): the first spell of the fight is always the beam, no draw
  else comboOf(stage?p1:p0,comboSize(1,stage)).forEach(fn=>fn());
  T.spell=sp;T.side=side;T.ri=cri;T.rage=rage||0;return T;
}
function beaconHide(){S.hide=null;for(const th of S.threats){if(th.k==='chunk'&&gt>=th.tl&&!(th.done&&gt>th.okT+.8)){(S.hide||(S.hide=new Set())).add(TOWER[th.ri])}}}
function drawBeaconFx(){
  const hit={x:HX+30,y:HY-40};
  for(const th of S.threats){
    if(gt<th.t0)continue;
    if(th.k==='whip'){const x0=LX+th.side*44,y0=GY-210;let tip;
      if(th.done){const k=clamp((gt-th.okT)/.5,0,1);if(k>=1)continue;tip={x:lerp(hit.x+60,x0+th.side*80,k),y:lerp(hit.y-60,y0+40,k)}}
      else if(gt<th.ti-.28){const k=eio(clamp((gt-th.t0)/(th.ti-.28-th.t0),0,1));tip={x:x0+th.side*120*k+40*k,y:y0-150*k}}
      else{const k=ein(clamp((gt-(th.ti-.28))/.28,0,1));tip={x:lerp(x0+th.side*120+40,hit.x,k),y:lerp(y0-150,hit.y,k)}}
      if(!th.sf&&gt>=th.ti-.28){th.sf=1;MUSIC.fx('whoosh')}
      tent(x0,y0,x0+th.side*60,y0-60,(x0+tip.x)/2,tip.y-80,tip.x,tip.y,7,1)}
    if(th.k==='chunk'){const p=TOWER[th.ri],o=p.e;let q;
      if(gt<th.tl){const k=(gt-th.t0)/(th.tl-th.t0);glow(o.x,o.y,50,'rgba(200,250,255,.9)',.8*k);tent(LX,LY,LX+60,LY+40,o.x+50,o.y-20,o.x+20,o.y,4,1);continue}
      if(!th.done){const k=ein(clamp((gt-th.tl)/(th.ti-th.tl),0,1));q={x:lerp(o.x,hit.x,k),y:lerp(o.y,hit.y,k)-Math.sin(Math.PI*k)*60,r:k*9}}
      else{const k=eio(clamp((gt-th.okT)/.8,0,1));const from=th.res==='ok'?{x:hit.x+80,y:hit.y-70}:hit;q={x:lerp(from.x,o.x,k),y:lerp(from.y,o.y,k),r:(1-k)*6};if(th.res==='ok'&&!th.sf){th.sf=1;MUSIC.fx('bellHit')}}
      ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.r);PDRAW[p.k](.85);ctx.restore()}
  }
}

