/* ---------- combat sound effects: wind-ups, releases and impacts ---------- */
const SFX_START={cri:'cryIn',cwave:'swell',spit:'creature',gulf:'rumble',giant:'charge',wall:'rumble',wheel:'bellSoft',wave:'rumble',rafter:'fallWhine',plank:'crackRun',dchain:'fallWhine',kwave:'swell',sring:'bellSoft',slam:'draw',sweep:'draw',chain:'chainSlip',stomp:'rumble',rock:'fallWhine',shard:'glints',wail:'voice',back:'swell',beam:'beam',lbeam:'beam',bolt:'charge',spike:'iceCrack',ring:'bellSoft',moon:'chainSlip',trap:'swell',burst:'overload',reform:'clank',implode:'overload'};
const ORB_FX={slow:'orbSlow',normal:'orbNorm',fast:'orbFast'};   // crackling note of the charge at the face, by orb type (SP.orb)
const SFX_MID={sbl:'bellHit',cri:'cryVoice',cwave:'echoArrive',spit:'throw',sring:'whoosh',orb:'throw',toll:'tollLast',ring:'whoosh',trap:'whooshDown',chunk:'clank',shard:'whoosh',sweep:'whoosh',slam:'whoosh'};
const SFX_HIT={orb:'impactLight',shard:'crackGlass',wail:'plant',cri:'crackGlass',cwave:'plant',spit:'jellyHit',wave:'plant',sring:'clank',slam:'slam',sweep:'plant',chain:'clank',bolt:'thunder',spike:'crackGlass',ring:'clank',hpBack:'clank',hpOut:'plant',plank:'chunk',dchain:'clank'};
/* attaques tenues (hold, sans impact ti) : un son quand elles frappent (th.ta) */
const SFX_HOLD={gulf:'whooshDown',giant:'beam',wall:'whoosh',wheel:'whoosh'};
/* cri de rage de chaque boss à l'annonce d'une rage et du dernier assaut (Voix, rage 1 : le Cri porte le sien, k:'cri') */
const RAGE_CRY={1:'rageElder',2:'rageVoice',3:'rageBeacon'};
function rageCry(n){if(S.phase===2&&n===1)return;MUSIC.fx(S.phase===3&&S.form===2?'rageDeep':RAGE_CRY[S.phase])}
function combatSfx(){
  if(S.mode!=='play'||S.paused)return;
  for(const th of S.threats){
    if(!th.a0&&gt>=th.t0){th.a0=1;const n=th.k==='wail'?(th.ill||th.pe||th.rp?'wailEcho':'wailCry'):th.k==='orb'&&th.ty?ORB_FX[th.ty]:SFX_START[th.k];if(n&&(th.real!==false||th.k==='orb'))MUSIC.fx(n)}   // the Voice's wail, then the same one far and soft (Illusion, echo)
    const mt=th.k==='toll'?th.tw:(th.k==='slam'||th.k==='sweep')?th.ti-.3:th.tl;
    if(mt!=null&&!th.a1&&gt>=mt){th.a1=1;const n=th.k==='cri'&&th.w?'cryEcho':th.k==='sbl'&&th.knell?'bellBig':SFX_MID[th.k];if(n)MUSIC.fx(n)}   // the Cry of a reflection: the same cry, farther
    if(!th.hold&&th.ti!=null&&!th.a2&&gt>=th.ti&&th.real!==false){th.a2=1;const n=SFX_HIT[th.k];if(n)MUSIC.fx(n)}
    if(th.hold&&th.ta!=null&&!th.a3&&gt>=th.ta&&th.real!==false){th.a3=1;const n=SFX_HOLD[th.k];if(n)MUSIC.fx(n)}
  }
}
function counterFx(){MUSIC.fx(S.phase===3&&S.form===2&&S.cnt&&S.cnt.rage?'goldReturn':[null,'impactLight','throw','thunder'][S.phase])}   // planche P3 : le Gouffre et la roue (contres de rage de la Sans-Fond) renvoient l'or dans la gueule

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

