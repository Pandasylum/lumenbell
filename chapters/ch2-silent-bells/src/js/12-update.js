/* ---------- update ---------- */
function update(dt){
  RIP.pas(dt);RIP.pasCine(dt);   // les contres de rage et d'ultime : leur horloge avance même pendant l'arrêt sur image
  // the riposte's shock: decays run in real time; during the hitstop the game time stands still
  S.flashHit=Math.max(0,(S.flashHit||0)-dt*SHOCK.flashDecay);S.recoil=Math.max(0,(S.recoil||0)-dt*SHOCK.recoilDecay);
  if(S.rings){for(const r of S.rings)r.life-=dt;S.rings=S.rings.filter(r=>r.life>0)}
  if(S.hitstop>0&&(S.mode==='play'||S.mode==='ko')&&!S.paused){const d=Math.min(dt,S.hitstop);S.hitstop-=d;gt-=d;return}
  if(S.mode==='play'&&!S.paused&&S.cnt&&S.cnt.big&&!S.rip){const Z=RIPOSTE_FX.slow,h=S.cnt.t+S.cnt.hitAt;if(gt>=h-Z.lead&&gt<h)gt-=dt*(1-Z.k)}   // slow motion just before the hit of a rage counter
  if(S.mode==='play'&&!S.paused){
    S.runT+=dt;
    plStep(dt);
    learnHold(dt);
    if(!S.pat&&!S.cnt&&gt>=S.nextAt)spawn();
    for(const th of S.threats){
      if(th.done)continue;
      if(th.hold){
        const rate=domeRate(th);if(rate===1)continue;   // the dome has just broken: the spell falls, then hits
        if(gt>=th.ta&&(gt<=th.tb||rate||th.sans!=null)){if(rate||th.sans!=null||S.pl.s!=='act'||!S.held){if(!th.safe){if(!rate){if(th.sans==null)th.sans=gt;if(gt<th.sans+TENIR.passe)continue}   // no dome: it is too late to raise one, the blow counts when the spell reaches his body
          th.done=true;th.res='hit';th.okT=gt;th.pat.ok=false;hurt(th);if(S.mode!=='play')break}}else if(!th.held){th.held=true;burst(HX,GY-110,10,'#b8fff4',4,.4)}}
        else if(gt>th.tb){th.done=true;th.res='ok';th.okT=gt;S.holdEnd=th.tb;if(S.fat)S.fat.t=0;if(S.pl.s==='act')LB.hero.stopped(S.pl,true)}
        continue;
      }
      if(gt>=th.ti){
        th.done=true;th.okT=gt;const p=S.pl;
        if(th.real===false){if(p.s==='act'&&aimedAt(th))fooled(th);else{th.res='pass';if(!S.tenir){LB.tuto.note('still');LB.feats.gesture('still')}burst(HX+20,GY-70,10,'#a49bbd',3,.5);play('fool')}}
        else if(stops(th)){success(th,LB.hero.perfect(p,gt));LB.hero.stopped(p)}
        else{th.res='hit';th.pat.ok=false;hurt(th);if(S.mode!=='play')break}
      }
    }
    if(S.mode==='play'&&S.pat&&S.pat.ths.every(t=>t.done))closePat();
    if(S.cnt&&!S.cnt.hit&&gt>=S.cnt.t+S.cnt.hitAt){S.cnt.hit=true;damageBoss(S.cnt.dmg)}
    counterVariantFx();
    if(S.cnt&&gt>=S.cnt.t+S.cnt.dur){S.cnt=null;S.bossHurtT=gt;S.frz=null}
  }
  if(S.mode==='ko'&&gt>S.koT+2.6&&!S.koShown){S.koShown=true;phaseCleared()}
  if(S.mode==='dead'&&gt>S.deadT+LB.CHUTE_T.ecran&&!S.deadShown){S.deadShown=true;deathCard()}
  S.threats=S.threats.filter(t=>gt<(t.tb||t.ti)+1.6);
  {const P=S.parts;let n=0;for(let i=0;i<P.length;i++){const p=P[i];if(gt-p.t0<p.life)P[n++]=p}P.length=n}   // in place: no array per frame
  S.shake*=Math.pow(.02,dt);
}
/* learning the hold: the first wave of tears, first spell of the chapter, waits for the dome (TENIR.lecon, Easy and Normal, phase I): while it waits the time of every threat still to come stands
   still (the wave stays at the edge of the dome, whose shadow is drawn by drawHero); released by the held dome only. A released wave is `safe`: it crosses
   without damage. Once succeeded it never plays again (LB.lecon). */
const LEARN_KEYS=['t0','tl','ts','ta','tb','ti'];
const LEARN_ON=()=>!!S.learn&&S.phase===2&&!S.d.trial&&!!TENIR.lecon.on[vdk()]&&!LB.lecon.faite();
const LEARN_FIRST=()=>LEARN_ON()&&!S.learn.first;   // the first pattern of the fight is forced to the wave of tears
function learnHold(dt){
  if(!LEARN_ON())return;
  const L=S.learn;
  if(!L.th){
    const th=S.threats.find(o=>o.k==='wail'&&o.hold&&!o.done&&!o.safe&&o.real!==false);
    if(!th||gt<th.ta-TENIR.lecon.lead)return;
    L.th=th}
  const th=L.th;
  if(th.done){L.th=null;return}
  if(S.holding&&domeAlpha()>=1){th.safe=true;L.th=null;L.suite=th;LB.lecon.reussie();return}   // the dome is up: the wave moves on and glides over it (L.suite: the sentence stays until it has passed)
  for(const o of S.threats)if(!o.done)for(const k of LEARN_KEYS)if(o[k]!=null)o[k]+=dt;   // time stands still
}
/* riposte after a clean series, in every phase (rule of Ember Bridge): dur = length of the Watcher's counter, hitAt = moment
   the boss is hit (s, internal phase number: 1 the King, 2 the Voice, 3 the Lighthouse); next = pause before the next series (glas only: counted from the series' end);
   ferme = the series closes this long after its last blow. The pause itself is common to every chapter: LB.RECUP (shared/js/18-boss-diff.js), from the hit of the riposte (ok) or from the last blow of a failed series (rate) */
/* POIDS : vif, moyen (par défaut) ou lourd, d'après le dernier sort de la série (T.der quand deux sorts partagent un nom) ; une rage reste moyenne ; la Rouille ratée a déjà sa propre attente (SP.rust.pause) */
const POIDS={rain:'vif',wail:'lourd',harpoon:'vif',sweep:'lourd',rust:'lourd',bolt:'vif',whip:'vif',beam:'lourd',kwave:'lourd',tide:'lourd',ring:'vif',anchor:'lourd',cross:'lourd',tempete:'lourd'};
/* FINI2 : ce qu'un sort garde à l'image après son dernier coup (s) ; dans un combo, le suivant attend (unParUn, 38-spells.js) */
const FINI2={coup:.3,sweep:.5};
const R_CNT={harpoon:{dur:1.7,hitAt:.7},1:{dur:1.3,hitAt:.55},2:{dur:1.3,hitAt:.55},3:{dur:1.3,hitAt:.55},rage:{dur:2.2,hitAt:1.25},next:1.45,ferme:.25};
/* the ripostes given time and weight (decision of 1 Dec 2026, docs/decisions/2026-12-01-c2-phare-rages.md): before, the light hit at .32-.42 s and the rage counters
   (1,25 s of charge in the maquettes) were squeezed into that; now an ordinary riposte hits at .55 s (the maquettes'), a rage counter (and the final counter of the
   Lighthouse) at 1.25 s. Same in every difficulty; windows, damage and recovery unchanged. RIPOSTE_FX (feel, visual and sound only):
   slow  = slow motion just before the hit of a rage counter: `lead` s before it, time runs at `k`;
   punch = a small zoom on the boss at the hit (z = extra scale, d = s); arm = the Watcher raises his staff (staffA) until the hit, then thrusts (`thrust` s);
   flare = the lantern flares at the launch for `flare` s (no common line of light: each counter keeps its own drawing); tail = the resonance of each boss after the hit (phase id). */
const RIPOSTE_FX={slow:{lead:.3,k:.35},punch:{z:.04,d:.25},arm:{rest:-1.42,up:-1.95,hit:-1.15,thrust:.35},flare:.3,tail:{1:'tollLast',2:'glints',3:'foamBurst'}};
/* a press dodges a reflection only if it was aimed at it: closer to it than to any real attack still to come */
function aimedAt(f){if(S.tenir)return false;const a=S.pl.at,d=Math.abs(a-f.ti);return!S.threats.some(o=>!o.done&&o!==f&&o.real!==false&&!o.hold&&o.ti!=null&&Math.abs(a-o.ti)<d)}
/* the Finish (phase II): the Watcher's charged bell and the Elder's bell resonate, he rings louder and louder and falls at the last stroke (times: SP.finish) */
/* instant (s from the start of the counter) of the resonance i: `step` apart, the last one held back by `hold` (the breath before the end) */
function finishAt(i){const F=SP.finish;return F.first+i*F.step+(i===F.strikes-1?F.hold:0)}
function finishStart(){const F=SP.finish,last=finishAt(F.strikes-1);S.cnt={t:gt,dmg:1,dur:last+F.hit+F.tail,hitAt:last+F.hit,k:1,spell:'finish'};RIP.lance('anc');LB.feats.unlock('k-riposte');S.nextAt=gt+99;MUSIC.fx('swell')}
function closePat(){
  const p=S.pat;S.pat=null;const poids=p.rage||p.fin?null:POIDS[p.ths.der||p.spell];
  // hauts faits : un sort marqué fx (Marée montante, Tempête de cloches) dont tous les éléments sont arrêtés, sans coup (« sans être touché », Normal ou plus)
  for(const id of new Set(p.ths.map(x=>x.fx).filter(Boolean)))if(p.ths.filter(x=>x.fx===id).every(x=>x.res==='ok'))LB.feats.award(id);
  // final assault of phase II (glas): no riposte; the Finish comes once enough glas are countered (total count), otherwise the glas start again
  if(p.spell==='glas'&&S.phase===1){if((S.glasN||0)>=SP.glas.need[vdk()])finishStart();else S.nextAt=gt+(p.ok?R_CNT.next:LB.recup('rate')-R_CNT.ferme);return}
  if(p.ok&&S.finalDone&&(VOICE_FX.direct&&S.phase===2||BEACON_FX.direct&&S.phase===3&&S.form===2)){damageBoss(LB.hitDmg(1,LB.perfSeries(p.ns,p.perf)));return}   // Ultimate rage of the Voice: the finish chains the end animation, no riposte shot before
  if(p.ok){
    const rg=p.rage||(p.fin&&S.phase===3&&S.form!==2),c=rg?R_CNT.rage:S.phase===1&&p.spell==='harpoon'?R_CNT.harpoon:R_CNT[S.phase];   // harpoon: slower, so that the ray is seen climbing the chain; rage (and the Lighthouse's final counter): the maquettes' long charge
    if(rg)MUSIC.fx('charge');
   
    S.cnt={t:gt,dmg:LB.hitDmg(1,LB.perfSeries(p.ns,p.perf)),dur:c.dur,hitAt:c.hitAt,k:S.phase,spell:p.spell,side:p.side,ri:p.ri,rage:p.rage||0,big:rg?1:0};if(rg)RIP.lance(p.rage?RIP.rage(S.phase,S.form,p.rage):'phare');LB.feats.unlock('k-riposte');S.nextAt=Math.max(gt+S.cnt.hitAt+LB.recup('ok',poids),rg?gt+RIP_T[S.rip.k].fin:0);play('counter');if(rg)MUSIC.fx('swell');else counterFx();
    say(S.phase===1?_('Combo blocked. The Watcher strikes back.','Série bloquée. Le Veilleur riposte.'):S.phase===2?_('Volley dodged. The Watcher sends the light back.','Volée esquivée. Le Veilleur renvoie la lumière.'):_('Attacks stopped. The Watcher sends the lightning back.','Attaques contrées. Le Veilleur renvoie la foudre.'));
  }else{S.nextAt=Math.max(gt,...p.ths.filter(x=>x.hold).map(x=>x.tb))+LB.recup('rate',p.spell==='rust'?null:poids)-R_CNT.ferme;if(S.frz)S.frzOff=gt;LB.parfait.fin()}   // series failed: the golden pieces hanging in the air fade out; a wave or a beam that hits crosses the screen to its end: the pause counts from there, no next sign over it
}


/* ---------- per-frame game logic on top of the engine ---------- */
function gameUpdate(dt){
  if(S.mode==='cine'&&S.cine&&gt-S.cine.t0>=CINE_LEN[S.phase][S.cine.k])endCine();
  combatSfx();
  // phase I: the muffled bell under the hatch
  if(S.phase===2&&(S.mode==='play'||(S.mode==='cine'&&S.cine&&S.cine.k==='in'))&&!S.paused){if(!S.hatchRing||gt-S.hatchRing>HATCH.toll){S.hatchRing=gt;MUSIC.fx('bellMuffled')}}
  if(S.phase===3&&S.form===2&&(S.mode==='play'||S.mode==='ko')&&!S.paused){
    S.ecPhi+=(S.bossHp<=S.bossMax/2?1.05:.7)*dt;
  }
  if(S.mode==='ko'&&!S.koShown&&gt>S.koT+.45){S.koShown=true;phaseCleared()}
}
