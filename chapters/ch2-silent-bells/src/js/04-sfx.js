/* ---------- audio : tout passe par LB.audio (shared/js/12-audio.js), un seul contexte pour la série ---------- */
const ensureAudio=LB.audio.ensure,tone=LB.audio.tone,noise=LB.audio.noise;
/* sounds of the Lighthouse's guard (phase III), synthesised, to tune by ear. snap = the dry crack of a tap; hum = the continuous drone of the held dome,
   a loop of oscillators (no sample): it fades in over `in` s and out over `out` s, and is stopped as soon as the dome is gone (humStep, every frame). */
const GUARD_SND={snap:{vol:.2},hum:{vol:.5,in:.15,out:.1}};
const sfx={
  block(p){tone(p?1046:880,.5,'sine',.22);tone(p?1568:1318,.35,'sine',.1);tone(2217,.2,'triangle',.05);if(p)tone(2093,.6,'sine',.07)},
  dodge(p){noise(.22,.25,'bandpass',600,2,null,null,2600);if(p)tone(1760,.25,'sine',.06)},
  hurt(){noise(.3,.4,'lowpass',700);tone(160,.35,'sawtooth',.12,null,null,60)},
  whiff(){tone(200,.08,'square',.05)},
  fool(){tone(2600,.25,'triangle',.08);tone(3150,.2,'triangle',.06);noise(.2,.12,'highpass',4000)},
  bossHit(){tone(80,.5,'sine',.4,null,null,40);noise(.25,.3,'lowpass',1200)},
  thud(p){tone(55,.2+.12*p,'sine',.3+.1*p,null,null,35);noise(.09+.05*p,.14+.07*p,'lowpass',2400,1,null,null,240)},
  squelch(p){tone(150,.3+.1*p,'sine',.24,null,null,48);noise(.22,.22,'lowpass',520,1,null,null,160)},
  toll(){[196,392,466,587,784].forEach((f,i)=>tone(f*(1+i*.002),1.6-i*.2,'sine',[.18,.1,.06,.05,.03][i]))},
  charge(){tone(220,.8,'sawtooth',.04,null,null,880)},
  bolt(){noise(.35,.35,'highpass',1800);tone(60,.4,'sine',.25,null,null,30)},
  snap(p){const Z=GUARD_SND.snap;noise(.05,Z.vol,'highpass',3200,1);tone(1900,.04,'square',Z.vol*.5,null,null,700);tone(300,.07,'triangle',Z.vol*.6,null,null,110);if(p)tone(3100,.05,'sine',Z.vol*.35)},
  shatter(){noise(.18,.28,'highpass',2500,1);tone(2400,.12,'triangle',.08,null,null,900);tone(160,.2,'sine',.14,null,null,70)},
  shield(){tone(660,.15,'sine',.05);tone(990,.15,'sine',.03)},
  counter(){tone(330,.4,'triangle',.12,null,null,990);noise(.3,.12,'bandpass',2000,3)},
  ko(){tone(110,2,'sine',.3,null,null,40);noise(1.4,.25,'lowpass',900,1,null,null,100)},
  win(){[523,659,784,1046].forEach((f,i)=>tone(f,1.2,'sine',.12,null,LB.audio.ctx?LB.audio.now()+i*.12:0))}
};
/* ---------- bruitages : fichiers sounds/*.mp3 du chapitre (Earshot, LB.audio.play), sur le modèle du Chapitre I (04-sfx.js du C1) ----------
   SND_FX : nom d'un effet (play(k) ou MUSIC.fx(nom)) -> couches [fichier, volume, vitesse (nombre ou [min,max] tirée au hasard), décalage (s)].
   SND_PERFECT : couche ajoutée au blocage / à l'esquive parfaits. SFX_MASTER : réglage général des fichiers (−30 %, comme au C1).
   SND_GAP : écart minimal (s) entre deux départs d'un même effet ; au plus 4 départs en 0,1 s (LB.audio.limiter, commun avec snd() du C1). Fichier absent ou pas encore décodé : la synthèse d'origine joue. */
/* 21 déc. (accord à l'image) : ko = le boss s'effondre (grondement sourd, plus la chute du Veilleur) ; reflet esquivé = verre qui tinte ; l'Ancien arme son ancre = chaîne qui cliquette (plus d'épée tirée) ;
   l'écho de la Voix arrive = souffle qui monte (plus de choc de métal). */
/* SND_MAX : durée (s) au-delà de laquelle un cri s'éteint en fondu (constante fade) : il ne hurle pas plus longtemps que l'image */
const SND_MAX={'voix-rage':1.6,'ancien-rage':1.6,'phare-rage':1.6,'sansfond-rage':1.8,'voix-cri':.9,fade:.12};
const SFX_MASTER=.7,SND_GAP={def:.08,step:.15,clank:.1,bellSoft:.08,glints:.3,wailEcho:.15};
const SND_FX={
  block:[['bloquer',.5],['veilleur-blocage',.3]],dodge:[['esquiver',.5],['veilleur-esquive',.28]],hurt:[['encaisser',.55],['veilleur-touche',.4]],
  whiff:[['coup-vide',.3]],fool:[['scintille',.3,1.2]],bossHit:[['toucher',.55]],thud:[['impact',.4]],squelch:[['eclabousse',.4]],toll:[['glas-court',.5]],
  charge:[['charge',.35]],bolt:[['foudre',.8]],snap:[['garde-claque',.35]],shatter:[['bouclier-brise',.5]],shield:[['veilleur-blocage',.25]],
  counter:[['riposte',.5]],ko:[['sourd-profond',.5]],win:[['victoire',.5]],
  step:[['pas',.22]],slam:[['coup-sourd',.5],['frappe',.35]],whoosh:[['grand-elan',.3]],whooshDown:[['descente',.35]],draw:[['chaine-arme',.55,.8]],heart:[['coeur',.5]],
  glints:[['scintille',.3]],orbSlow:[['orbe',.5,.8]],orbNorm:[['orbe',.5]],orbFast:[['orbe',.45,1.3]],swell:[['montee',.35]],crackGlass:[['glace',.4,1.5]],
  sting:[['accroche',.5]],throw:[['lancer',.4]],impactLight:[['contre-leger',.5]],overload:[['surcharge',.4]],explosion:[['explosion',.65]],
  glassRain:[['pluie-verre',.35]],voice:[['voix-cri',.4]],wailCry:[['voix-pleur',.4,[.94,1.06]]],wailEcho:[['voix-pleur',.14,.97,.22]],
  weepFar:[['voix-pleurs-loin',.5]],wailLast:[['voix-dernier',.55]],lanternSplash:[['lanterne-eau',.5]],lanternSink:[['lanterne-coule',.5]],
  flameDim:[['flamme-baisse',.4]],hatchGroan:[['trappe',.5]],bilge:[['cale',.4]],chainStep:[['chaine',.15,1.2]],anchorDrag:[['ancre',.4]],
  bellDull:[['cloche-sourde',.22]],lanternHum:[['lanterne-vibre',.3]],crackedBell:[['cloche-felee',.45]],tideFar:[['maree',.35]],echoArrive:[['montee',.3,1.25]],
  rumble:[['grondement',.5]],chainSlip:[['chaine',.4]],plant:[['coup-sourd',.45]],tollLast:[['glas-court',.55,.75]],crackRun:[['planches',.45]],
  chunk:[['chute-bloc',.45]],iceCrack:[['glace',.45]],land:[['atterrit',.45]],burst:[['eclat',.5]],murmur:[['murmure',.5]],creature:[['creature',.35]],
  jellyHit:[['masse-molle',.45]],clank:[['frappe',.3]],ignite:[['allumage',.45]],beam:[['rayon',.4]],thunder:[['tonnerre',.6]],scream:[['cri',.4]],
  fallWhine:[['chute-siffle',.35]],dissolve:[['dissolution',.4]],bellHit:[['cloche',.4,[.85,1.25]]],bellBig:[['grosse-cloche',.55]],
  bellMuffled:[['cloche-sourde',.22]],bellSoft:[['clochette',.3,[.9,1.3]]],bellChime:[['carillon',.35]],bellCascade:[['cascade-cloches',.45]],
  zap:[['decharge',.4]],refill:[['recharge',.4]],stars:[['etoiles',.35]],
  /* lot 2 (sans synthèse d'origine : fichier seul) : le Cri de la Voix (inspiration, cri), cris de rage des boss, sons de l'intro du chapitre */
  cryIn:[['voix-inspire',.45]],cryVoice:[['voix-rage',.7]],cryEcho:[['voix-rage',.3,1.05,.05]],rageVoice:[['voix-rage',.55,1.08]],rageElder:[['ancien-rage',.6]],rageBeacon:[['phare-rage',.6]],rageDeep:[['sansfond-rage',.6]],
  /* lot 3 : sorts de la P3 (planche) */
  lampOut:[['lampe-eteinte',.45]],embers:[['braises',.3]],ringTink:[['anneau-tinte',.4]],foamBurst:[['gerbe',.45]],goldReturn:[['renvoi-dore',.55]],bellLight:[['cloche-allume',.2]],waterTrail:[['trainee-eau',.35]],
  humDome:[['bourdon-c2',.5]],   /* bourdon du dôme : boucle lancée par humSet (volume : GUARD_SND.hum.vol) */
  foghorn:[['corne-brume',.35]],boats:[['bateaux',.4]],sandStep:[['pas-sable',.3]]
};
SND_FX['fx:shatter']=[['verre-brise',.5]];SND_FX['fx:charge']=[['charge',.35]];   // MUSIC.fx du même nom qu'un effet de play() : verre brisé, charge de l'éclair
const SND_PERFECT={};   /* le tintement du parfait est commun (LB.parfait, branché dans 11-hero-states.js) : plus de couche propre au chapitre */
const sndFire=LB.audio.limiter();   // écart minimal et limite de départs : outil commun (shared/js/12-audio.js), le même que snd() du C1
/* joue les couches de l'effet k ; true si au moins un fichier est parti (sinon la synthèse prend le relais) ; extra = couche en plus (parfait) */
function sndFx(k,extra){
  const L=SND_FX[k],A=LB.audio;if(!L||!A.ctx||!A.sound||!L.every(c=>A.has(c[0])))return false;
  const t=A.now();
  if(!sndFire(k,SND_GAP[k.replace('fx:','')]||SND_GAP.def))return true;   // trop rapproché : rien (ni fichier ni synthèse)
  let ok=false;
  for(const c of extra?L.concat([extra]):L){const r=Array.isArray(c[2])?c[2][0]+Math.random()*(c[2][1]-c[2][0]):c[2]||1;
    const h=A.play(c[0],{vol:c[1]*SFX_MASTER,rate:r,when:t+(c[3]||0)});if(h){ok=true;const m=SND_MAX[c[0]];if(m)h.stop(t+(c[3]||0)+m,SND_MAX.fade)}}
  return ok;
}
function play(k,a){if(LB.audio.ctx&&LB.audio.sound&&!sndFx(k,a&&SND_PERFECT[k]))sfx[k](a)}
/* the hum of the held dome: one voice at most; stopped (faded out, oscillators stopped) as soon as `on` is false, the sound is off or the context was replaced */
let hum=null;
function humSet(on){
  const A=LB.audio,c=A.ctx,Z=GUARD_SND.hum;
  if(hum&&(hum.c!==c||!on||!A.sound)){const h=hum;hum=null;
    try{const t=h.c.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(h.g.gain.value,t);h.g.gain.linearRampToValueAtTime(0,t+Z.out);h.src.stop(t+Z.out+.02)}catch(e){}}
  if(!on||hum||!c||!A.sound||!A.sfx||c.state!=='running'||!A.has('bourdon-c2'))return;
  try{const t=c.currentTime,g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(Z.vol,t+Z.in);g.connect(A.sfx);
    const src=A.play('bourdon-c2',{bus:g,loop:true,loopStart:.05,loopEnd:-.05});if(!src){g.disconnect();return}hum={c,g,src}}catch(e){hum=null}}
function humStep(){humSet($('menu').hidden&&(S.mode==='play'||S.mode==='cine')&&!S.paused&&domeAlpha()>0)}



/* ---------- combat sound effects: wind-ups, releases and impacts ---------- */
const SFX_START={cri:'cryIn',cwave:'swell',spit:'creature',gulf:'rumble',giant:'charge',wall:'rumble',wheel:'bellSoft',wave:'rumble',rafter:'fallWhine',plank:'crackRun',dchain:'fallWhine',kwave:'swell',sring:'bellSoft',slam:'draw',sweep:'draw',chain:'chainSlip',stomp:'rumble',rock:'fallWhine',shard:'glints',wail:'voice',back:'swell',beam:'beam',lbeam:'beam',bolt:'charge',spike:'iceCrack',ring:'bellSoft',moon:'chainSlip',trap:'swell',burst:'overload',reform:'clank',implode:'overload'};
const ORB_FX={slow:'orbSlow',normal:'orbNorm',fast:'orbFast'};   // crackling note of the charge at the face, by orb type (SP.orb)
const SFX_MID={sbl:'bellHit',cri:'cryVoice',cwave:'echoArrive',spit:'throw',sring:'whoosh',orb:'throw',toll:'tollLast',ring:'whoosh',trap:'whooshDown',chunk:'clank',shard:'whoosh',sweep:'whoosh',slam:'whoosh'};
const SFX_HIT={cri:'crackGlass',cwave:'plant',spit:'jellyHit',wave:'plant',sring:'clank',slam:'slam',sweep:'plant',chain:'clank',bolt:'thunder',spike:'crackGlass',ring:'clank',hpBack:'clank',hpOut:'plant',plank:'chunk',dchain:'clank'};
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
