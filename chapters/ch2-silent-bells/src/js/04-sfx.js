/* ---------- audio : tout passe par LB.audio (shared/js/12-audio.js), un seul contexte pour la série ---------- */
const ensureAudio=LB.audio.ensure;
/* bourdon du dôme tenu (phase III) : boucle de deux verres d'eau qui chantent sous le doigt, jouée une octave plus bas (rate, calée sur le la du chapitre) ; fondu d'entrée `in` s, de sortie `out` s,
   coupée dès que le dôme disparaît (humStep, à chaque image) */
const GUARD_SND={hum:{vol:.3,rate:.4918,in:.15,out:.1}};
/* ---------- bruitages : enregistrements CC0 de shared/sounds/ (LB.audio.play), sur le modèle du Chapitre I (04-sfx.js du C1) ----------
   SND_FX : nom d'un effet (play(k) ou MUSIC.fx(nom)) -> couches [fichier, volume, vitesse (nombre ou [min,max] tirée au hasard), décalage (s)].
   SFX_MASTER : réglage général des fichiers (−30 %, comme au C1).
   SND_GAP : écart minimal (s) entre deux départs d'un même effet ; au plus 6 départs en 0,1 s (LB.audio.limiter, commun avec snd() du C1). Fichier absent ou pas encore décodé : rien ne joue (aucune synthèse, comme les C1 et C3). */
/* 21 déc. (accord à l'image) : ko = le boss s'effondre (grondement sourd, plus la chute du Veilleur) ; reflet esquivé = verre qui tinte ; l'Ancien arme son ancre = chaîne qui cliquette (plus d'épée tirée) ;
   l'écho de la Voix arrive = souffle qui monte (plus de choc de métal). */
/* SND_MAX : durée (s) au-delà de laquelle un cri s'éteint en fondu (constante fade) : il ne hurle pas plus longtemps que l'image */
const SND_MAX={'voix-rage':1.6,'ancien-rage':1.6,'phare-rage':1.6,'sansfond-rage':1.8,'voix-cri':.9,fade:.12};
const SFX_MASTER=.7,SND_GAP={def:.08,step:.15,clank:.1,bellSoft:.08,glints:.3,wailEcho:.15};
const SND_FX={
  block:[['bloquer',.5],['veilleur-blocage',.3]],dodge:[['esquiver',.5],['veilleur-esquive',.28]],hurt:[['encaisser',.55],['veilleur-touche',.4]],fall:[['veilleur-chute',.6,1,.3]],
  fool:[['scintille',.38,1.2]],thud:[['impact',.77]],squelch:[['eclabousse',.4]],toll:[['glas-court',.5]],
  charge:[['charge',.35]],bolt:[['foudre',.8]],snap:[['garde-claque',.6]],shatter:[['bouclier-brise',.5]],shield:[['veilleur-blocage',.48]],
  counter:[['riposte',.5]],ko:[['sourd-profond',.5]],win:[['victoire',.5]],
  step:[['pas',.22]],slam:[['coup-sourd',.5],['frappe',.35]],whoosh:[['grand-elan',.3]],whooshDown:[['descente',.35]],draw:[['chaine-arme',.74,.8]],heart:[['coeur',.5]],
  glints:[['scintille',.3]],orbSlow:[['orbe',.8,.8]],orbNorm:[['orbe',.66]],orbFast:[['orbe',.53,1.3]],swell:[['montee',.35]],crackGlass:[['glace',.6,1.5]],
  sting:[['accroche',.5]],throw:[['lancer',.4]],impactLight:[['contre-leger',.5]],overload:[['surcharge',.4]],explosion:[['explosion',.65]],
  glassRain:[['pluie-verre',.35]],voice:[['voix-cri',.4]],wailCry:[['voix-pleur',.4,[.94,1.06]]],wailEcho:[['voix-pleur',.14,.97,.22]],
  weepFar:[['voix-pleurs-loin',.5]],wailLast:[['voix-dernier',1.2]],mirrorOut:[['scintille',.45,1.2]],lanternSplash:[['lanterne-eau',.67]],
  flameDim:[['flamme-baisse',.4]],hatchGroan:[['trappe',.5]],bilge:[['cale',.4]],chainStep:[['chaine',.15,1.2]],anchorDrag:[['ancre',.4]],
  lanternHum:[['lanterne-vibre',.3]],crackedBell:[['cloche-felee',.45]],tideFar:[['maree',.35]],echoArrive:[['montee',.3,1.25]],
  rumble:[['grondement',.5]],chainSlip:[['chaine',.4]],plant:[['coup-sourd',.58]],tollLast:[['glas-court',.55,.75]],crackRun:[['planches',.45]],
  chunk:[['chute-bloc',.71]],iceCrack:[['glace',.65]],land:[['atterrit',.45]],burst:[['eclat',.5]],murmur:[['murmure',.5]],creature:[['creature',.35]],
  jellyHit:[['masse-molle',.59]],clank:[['frappe',.82]],ignite:[['allumage',.45]],beam:[['rayon',.4]],thunder:[['tonnerre',.6]],scream:[['cri',.4]],
  fallWhine:[['chute-siffle',.35]],dissolve:[['dissolution',.4]],bellHit:[['cloche',.4,[.85,1.25]]],bellBig:[['grosse-cloche',.55]],
  bellMuffled:[['cloche-sourde',.22]],bellSoft:[['clochette',.42,[.9,1.3]]],bellChime:[['carillon',.35]],bellCascade:[['cascade-cloches',.45]],
  zap:[['decharge',.4]],refill:[['recharge',.4]],stars:[['etoiles',.35]],
  /* lot 2 : le Cri de la Voix (inspiration, cri), cris de rage des boss, sons de l'intro du chapitre */
  cryIn:[['voix-inspire',.45]],cryVoice:[['voix-rage',.7]],cryEcho:[['voix-rage',.3,1.05,.05]],rageVoice:[['voix-rage',.55,1.08]],rageElder:[['ancien-rage',.6]],rageBeacon:[['phare-rage',.6]],rageDeep:[['sansfond-rage',.6]],
  /* lot 3 : sorts de la P3 (planche) */
  lampOut:[['lampe-eteinte',.59]],embers:[['braises',.3]],ringTink:[['anneau-tinte',.4]],foamBurst:[['gerbe',.45]],goldReturn:[['renvoi-dore',.55]],bellLight:[['cloche-allume',.27]],waterTrail:[['trainee-eau',.35]],
  /* les vagues (Voix, Ancien, Phare) : l'eau court, la grande lame gronde, elle se brise sur lui */
  waveRun:[['trainee-eau',.5,.8]],waveBig:[['maree',.55,1.1,0,1.8]],waveHit:[['eclabousse',.5,.9]],waveOver:[['trainee-eau',.4,.7]],
  humDome:[['bourdon-c2',.5]],   /* bourdon du dôme : boucle lancée par humSet (volume : GUARD_SND.hum.vol) */
  foghorn:[['corne-brume',.35]],boats:[['bateaux',.4]],sandStep:[['pas-sable',.3]]
};
SND_FX['fx:shatter']=[['verre-brise',.5]];SND_FX['fx:charge']=[['charge',.35]];   // MUSIC.fx du même nom qu'un effet de play() : verre brisé, charge de l'éclair
const sndFire=LB.audio.limiter();   // écart minimal et limite de départs : outil commun (shared/js/12-audio.js), le même que snd() du C1
/* joue les couches de l'effet k ; vrai si au moins un fichier est parti (le tintement du parfait est commun : LB.parfait) */
function sndFx(k){
  const L=SND_FX[k],A=LB.audio;if(!L||!A.ctx||!A.sound)return false;
  const t=A.now();
  if(!sndFire(k,SND_GAP[k.replace('fx:','')]||SND_GAP.def))return true;   // trop rapproché : rien
  let ok=false;
  for(const c of L){const r=Array.isArray(c[2])?c[2][0]+Math.random()*(c[2][1]-c[2][0]):c[2]||1;
    const h=A.play(c[0],{vol:c[1]*SFX_MASTER,rate:r,when:t+(c[3]||0)});if(h){ok=true;const m=c[4]||SND_MAX[c[0]];if(m)h.stop(t+(c[3]||0)+m,SND_MAX.fade)}}
  return ok;
}
function play(k){sndFx(k)}
/* the hum of the held dome: one voice at most; stopped (faded out) as soon as `on` is false, the sound is off or the context was replaced */
let hum=null;
function humSet(on){
  const A=LB.audio,c=A.ctx,Z=GUARD_SND.hum;
  if(hum&&(hum.c!==c||!on||!A.sound)){const h=hum;hum=null;
    try{const t=h.c.currentTime;h.g.gain.cancelScheduledValues(t);h.g.gain.setValueAtTime(h.g.gain.value,t);h.g.gain.linearRampToValueAtTime(0,t+Z.out);h.src.stop(t+Z.out+.02)}catch(e){}}
  if(!on||hum||!c||!A.sound||!A.sfx||c.state!=='running'||!A.has('bourdon-c2'))return;
  try{const t=c.currentTime,g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(Z.vol,t+Z.in);g.connect(A.sfx);
    const src=A.play('bourdon-c2',{bus:g,loop:true,loopStart:.05,loopEnd:-.05,rate:Z.rate});if(!src){g.disconnect();return}hum={c,g,src}}catch(e){hum=null}}
function humStep(){humSet($('menu').hidden&&(S.mode==='play'||S.mode==='cine')&&!S.paused&&domeAlpha()>0)}



/* ---------- combat sound effects: wind-ups, releases and impacts ---------- */
const SFX_START={cri:'cryIn',cwave:'swell',spit:'creature',gulf:'rumble',giant:'charge',wall:'rumble',wheel:'bellSoft',wave:'rumble',rafter:'fallWhine',plank:'crackRun',dchain:'fallWhine',kwave:'swell',sring:'bellSoft',slam:'draw',sweep:'draw',chain:'chainSlip',stomp:'rumble',rock:'fallWhine',shard:'glints',wail:'voice',back:'swell',beam:'beam',lbeam:'fx:charge',bolt:'charge',spike:'iceCrack',ring:'bellSoft',moon:'chainSlip',trap:'swell',burst:'overload',reform:'clank',implode:'overload'};
const ORB_FX={slow:'orbSlow',normal:'orbNorm',fast:'orbFast'};   // crackling note of the charge at the face, by orb type (SP.orb)
const SFX_MID={sbl:'bellHit',cri:'cryVoice',cwave:'echoArrive',spit:'throw',sring:'whoosh',orb:'throw',toll:'tollLast',ring:'whoosh',trap:'whooshDown',chunk:'clank',shard:'whoosh',sweep:'whoosh',slam:'whoosh'};
const SFX_HIT={cri:'crackGlass',cwave:'plant',spit:'jellyHit',sring:'clank',slam:'slam',sweep:'plant',chain:'clank',bolt:'thunder',spike:'crackGlass',ring:'clank',hpBack:'clank',hpOut:'plant',plank:'chunk',dchain:'clank'};
/* attaques tenues (hold, sans impact ti) : un son quand elles frappent (th.ta) */
const SFX_HOLD={wave:'plant',gulf:'whooshDown',giant:'beam',wall:'whoosh',wheel:'whoosh'};
/* le rayon de la Sans-Fond part de sa cloche peu avant de toucher : [avance sur le contact (s), effet] */
const SFX_AVANT={lbeam:[.75,'beam'],reform:[.85,'beam']};
/* vagues d'eau : [écart (s), repère, effet] au moment où l'eau se lève ou s'élance ; elle se brise au contact (waveHit) */
const SFX_EAU={wail:[0,'tl','waveRun'],wave:[0,'tl','waveRun'],lame:[-1.6,'ti','waveBig'],kwave:[0,'ts','waveRun'],wall:[-.1,'ts','waveBig']};
const EAU_SUR=.18;   // tenue, la vague coule ensuite par-dessus le dôme (waveOver), s après le contact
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
    const av=SFX_AVANT[th.k];if(av&&!th.a4&&gt>=th.ta-av[0]){th.a4=1;MUSIC.fx(av[1])}
    const e=th.real!==false&&(th.k!=='lame'||th.eau)&&SFX_EAU[th.k];if(e){if(!th.e0&&gt>=th[e[1]]+e[0]){th.e0=1;MUSIC.fx(e[2])}if(!th.e1&&gt>=(th.hold?th.ta:th.ti)){th.e1=1;MUSIC.fx('waveHit')}
      if(th.hold&&!th.e2&&gt>=th.ta+EAU_SUR&&gt<th.tb&&th.res!=='hit'){th.e2=1;MUSIC.fx('waveOver')}}
  }
}
function counterFx(){MUSIC.fx(S.phase===3&&S.form===2&&S.cnt&&S.cnt.rage?'goldReturn':[null,'impactLight','throw','thunder'][S.phase])}   // planche P3 : le Gouffre et la roue (contres de rage de la Sans-Fond) renvoient l'or dans la gueule
