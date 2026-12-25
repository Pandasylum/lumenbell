/* ---------- bruitages du Chapitre III : enregistrements CC0 de shared/sounds/ (tools/son/cc0/, PR 407) ----------
   Même modèle que le C2 (04-sfx.js) : SND_FX = nom d'un effet -> couches [fichier, volume, vitesse (nombre ou [min,max] tirée au hasard), décalage (s)] ;
   LB.audio.limiter (écart minimal par effet, 6 départs au plus en 0,1 s) ; réglage général SFX_MASTER ; rangés par scène (commun / phase1 / intro / outro : LB.audio.sceneIf, 64-music.js).
   Fichier absent ou pas encore décodé : rien ne joue (aucune synthèse de repli). Les bruitages restent sous la musique (bus sfx .9, musique .6 × .3 comme au C2, SFX_MASTER .7).
   Rien n'est lancé depuis la logique des sorts : sfxStep() (appelée par la boucle) lit l'état S (menaces, contre, rages, chute) et joue ce qui vient de changer ; les cinématiques
   d'intro et d'outro lancent leurs sons par `cue` (LB.cine), aux secondes de CUE3 (table ci-dessous : aucun temps en dur ailleurs). */
const SFX_MASTER=.7;
/* SND_MAX : durée (s) au-delà de laquelle un cri s'éteint en fondu (constante fade) : il ne hurle pas plus longtemps que l'image */
const SND_MAX={'egares-rage':1.4,'chef-rugit':1.8,'chef-hurle':2.2,'souche-rugit':2.4,'cerf-brame':2.2,
  /* 21 déc. : le chant s'arrête avant la 1re cloche fêlée, la souche jaillit sans retomber, fusion et fente à la durée de leur image */
  'chef-invoque':.8,'souche-jaillit':2.6,'fusion-egares':4.2,'souche-fend':2.5,'chef-part':2.4,fade:.12};
const SND_GAP={def:.08,stepLeaf:.2,sprout:.12,awaken:.6,fall:.12,egareEffort:.35,egareEffort2:.35,egareHurt:.4,chefEffort1:.3,chefEffort2:.3,chefHurt:.4,chefRoar:1,chefCry:1,chefMoan:1,chefCall:1,massEffort:.4,massHurt:.4,candle:.18,bellDull:.5,eyes:.3,deerCall:.8,stump:.6,split:.6,thunder:.5,merge:.8,sol:.3,slap:.2};
const SND_FX={
  /* le Veilleur (commun) */
  block:[['bloquer',.5],['veilleur-blocage',.3]],hurt:[['encaisser',.55],['veilleur-touche',.4]],raise:[['veilleur-blocage',.43]],
  charge:[['charge',.3]],holdOn:[['charge',.3,.8]],holdNow:[['clochette',.57,1.5]],
  /* le vortex du tenir (phase III, planche c3-tenir-vortex) : son souffle quand il naît, puis la boule pleine se fend et crépite (le signal du relâcher, pour l'oreille) */
  vortex:[['ronde-tourne',.3,1.15]],crackle:[['souche-craque',.38,1.7],['clochette',.45,1.5]],tapCue:[['etincelle',.48,1.3]],release:[['relache',.45]],sleep:[['endormi',.35,1,.3]],villFall:[['villageois-tombe',.45]],defeat:[['veilleur-chute',.6]],
  /* les sorts : lancer, éclat, chute */
  launchBark:[['ecorce-lance',.4]],launchThorn:[['epine-lance',.35]],launchRose:[['rose-lance',.3]],launchVine:[['liane-fouet',.4]],vineWhip:[['liane-claque',.59]],
  barkBreak:[['ecorce-eclat',.45]],thornStick:[['epine-plante',.5]],roseBurst:[['rose-eclat',.45]],vineDrop:[['liane-sol',.4,1,.1]],rootsBreak:[['racines-brisees',.61]],
  sprout:[['racines',.35,[.9,1.1]]],seed:[['graine',.62]],burn:[['allumage',.33]],
  stepLeaf:[['pas-feuilles',.2,[.85,1.15]]],
  /* les égarés : arrivée, éveil, rage, douleur, chute */
  roots:[['racines',.51]],awaken:[['murmure',.3],['egares-grogne',.5,[.85,1.1]]],rage:[['egares-rage',.6],['grondement',.3]],bossHit:[['egare-touche',.5],['toucher',.3]],fall:[['egare-tombe',.4,[.85,1.1]]],
  hum:[['fredonne',.3,.95]],
  /* voix (bois et sève, jamais de métal) : les égarés poussent un effort à chaque lancer, gémissent quand le contre les touche, soupirent en tombant */
  egareEffort:[['egare-effort-1',.4,[.9,1.1]]],egareEffort2:[['egare-effort-2',.4,[.9,1.1]]],egareHurt:[['egare-souffre',.45,[.9,1.1]]],fallSigh:[['egares-soupirent',.4]],
  /* le chef aux ramures (phase II) : efforts de ses gestes, appel, douleur, cris de rage et de chute, gémissement à genoux ; la masse d'égarés sous lui pousse et souffre */
  chefEffort1:[['chef-effort-1',.45,[.92,1.08]]],chefEffort2:[['chef-effort-2',.45,[.92,1.08]]],chefCall:[['chef-appel',.5]],chefRoar:[['chef-rugit',.55]],chefHurt:[['chef-souffre',.5,[.92,1.08]]],chefCry:[['chef-hurle',.6]],chefMoan:[['chef-gemit',.45]],
  massEffort:[['masse-effort',.35,[.9,1.1]]],massHurt:[['masse-souffre',.4,[.9,1.1]]],
  /* le chef au réveil de la souche (phase III) */
  chefGrab:[['chef-saisit',.45]],chefPull:[['chef-arrache',.5]],chefPart:[['chef-part',.4]],
  /* les contres, un par sort : départ commun, puis le coup selon le sort */
  cGo:[['riposte',.35]],cBell:[['cloche',.4],['cloche-resonance',.3,1,.04]],cShards:[['verre-brise',.52]],domeBreak:[['verre-brise',.6],['bouclier-brise',.4,1.1,.03],['encaisser',.35,.8,.05]],cRay:[['rayon',.3]],cWave:[['contre-onde',.45]],cPetals:[['contre-petales',.4]],
  cImpact:[['explosion',.3,.7],['ecorce-eclat',.35,.8]],   /* le coup porté des contres simples (LB.impact) : sourd et boisé, jamais de tonnerre */
  cR1:[['braises',.4],['allumage',.35]],cR2:[['contre-onde',.45],['grondement',.35]],cFin:[['explosion',.5]],
  /* fin de phase : bouclier immense, explosion, glas de la tour */
  shieldCharge:[['charge',.4,.8]],shieldBoom:[['explosion',.6],['bouclier-brise',.45]],knell:[['glas-court',.5],['clochette',.2,.8]],
  /* phase II : le chef plante son bâton, les égarés gémissent puis fusionnent ; la grande foudre ; la masse se déchire (fichiers de phase2/) */
  staff:[['baton-plante',.5]],mob:[['egares-gemissent',.45]],moan:[['egares-rales',.4,[.92,1.08]]],merge:[['fusion-egares',.55]],massTear:[['masse-dechire',.5]],kneel:[['chef-genoux',.45]],deep:[['sourd-profond',.4]],
  thunder:[['foudre',.8],['tonnerre',.3,1,.12]],
  /* rages de la phase I (planche c3-rages), mélanges du stock commun : le grondement qui monte sous l'annonce du sol (27-rages.js, groundTell : un seul son par coup, sur la poche de sève), la main de l'égaré
     qui frappe la terre (slap : la ronce en colimaçon de la rage 1 sort), la nuit qui tombe (voile), la cloche fêlée de la tour (procession) */
  sol:[['grondement',.35,1.25],['racines',.22,.8,.25]],slap:[['egare-tombe',.3,1.3],['racines',.15,1.2]],veil:[['grondement',.41,.8]],towerBell:[['cloche',.22,.85],['cloche',.14,.84,.45]],
  /* phase III : l'invocation (chef, cloche fêlée, cercle de racines, souche), le cerf, les sorts (fichiers de phase3/) */
  chant:[['chef-invoque',.45]],crack:[['cloche-fendue',.51,[.9,1.1]]],circle:[['cercle-racines',.5]],stump:[['souche-jaillit',.6]],stumpRoar:[['souche-rugit',.6],['grondement',.25]],split:[['souche-fend',.6]],
  /* rages du cerf (planche c3-rages), mélanges du stock : la harde qui galope (sabots en grappe, sol qui gronde), le cerf de la harde qui se défait en feuilles */
  harde:[['cerf-pietine',.35,.8],['cerf-pietine',.28,.9,.16],['cerf-pietine',.22,.75,.33],['grondement',.2,1.1]],feuilles:[['contre-petales',.32,1.15],['pas-feuilles',.3,.9]],petales:[['contre-petales',.28,1.05],['pas-feuilles',.3,.9,.35],['contre-petales',.36,.95,.6]],
  lantFall:[['clochette',.34,.62],['toucher',.3,1.2]],deerFall:[['poing-sol',.6,.75],['cerf-pietine',.35,.7],['egare-tombe',.4,.8]],   /* la lanterne du Lié sur la pierre ; le corps du cerf qui s'abat */
  deerCall:[['cerf-brame',.5]],hoof:[['cerf-pietine',.45,[.9,1.1]]],fist:[['poing-sol',.5,[.9,1.05]]],spore:[['vesse-eclat',.35,[.9,1.2]]],sporeBig:[['vesse-geante',.45]],swarm:[['essaim',.3]],spin:[['ronde-tourne',.35]],carrier:[['porteur-marche',.4,[.9,1.1]]],
  /* vie du combat : bruits de fond tirés au hasard, plus discrets que les sorts */
  idleG1:[['egares-grogne',.5,[.85,1.1]]],idleG2:[['egares-grogne-2',.5,[.85,1.1]]],idleWood:[['bois-craque',.4,[.85,1.15]]],idleMass:[['masse-grogne',.5,[.85,1.1]]],idleStump:[['souche-craque',.5,[.85,1.1]]],idleDeer:[['cerf-souffle',.45,[.85,1.1]]],
  /* scènes du 25 déc. 2026 (50 à 55, 79) : mélanges du stock */
  lash:[['liane-claque',.6]],lashB:[['liane-claque',.57,1.05]],burst:[['souche-jaillit',.6]],under:[['grondement',.6],['racines',.7,1,.13],['roche-arrache',.5,1,.28]],slabs:[['racines-brisees',.5],['roche-arrache',.5,.9,.4]],
  rattle:[['lanterne-vibre',.4]],hand:[['egare-souffre',.35,.85]],handFall:[['egare-tombe',.5,.9]],out:[['bougie-eteinte',.35]],thud:[['coup-sourd',.6]],rumble:[['grondement',.5]],pull:[['racines',.6]],
  gleam:[['yeux',.6]],gleam2:[['yeux',.3,.9]],strain:[['souche-craque',.5],['grondement',.55,1,.05]],birth:[['souche-jaillit',.8],['explosion',.6,.8,.05],['ecorce-eclat',.5,1,.1],['racines-brisees',.6,1,.15]],
  bellow:[['cerf-brame',.8]],land:[['poing-sol',.8],['impact',.6,1,.01]],breath:[['cerf-souffle',.4,[.92,1.05]]],paw:[['cerf-pietine',.45,[.92,1.05]]],
  cHurtDeer:[['cerf-brame',.4,1.1],['racines',.4,1.2,.23],['poing-sol',.55,1,.58],['cerf-souffle',.45,.9,1.38],['cerf-pietine',.4,1,1.9]],   /* le cerf chassé en arrière par un contre simple */
  grow:[['racines',.45],['bois-craque',.5,1,.3],['souche-craque',.35,1,1]],   /* la forêt se referme (rage des égarés, rages en Difficile) */
  flame:[['embrasement',.45]],bigBell:[['grosse-cloche',.6]],chimes:[['carillon',.35]],windFar:[['vent-froid',.45]],
  /* intro et outro */
  gust:[['charge',.35,1.2]],   /* rafale du contre (phase III) */
  wind:[['foret-vent',.3]],sheaf:[['gerbe-pose',.57]],bellDull:[['cloche-sourde',.25]],candleOut:[['bougie-eteinte',.4]],transform:[['transformation',.45]],eyes:[['yeux',.3,[.9,1.2]]],swell:[['montee',.3]],
  spark:[['etincelle',.59]],ignite:[['allumage',.4]],chime:[['clochette',.37]],morning:[['matin',.1]],candle:[['bougie-allume',.55,[.9,1.2]]],towerLight:[['tour-lumiere',.35]],
  ringClose:[['anneau-tinte',.4],['carillon',.2]],cold:[['vent-froid',.3]],book:[['livre-glace',.58]]
};
const sndFire=LB.audio.limiter();   // outil commun (shared/js/12-audio.js), le même que le C1 et le C2
/* joue les couches de l'effet k ; extra = couche en plus ; vol = facteur de volume ; renvoie vrai si au moins un fichier est parti */
function sfx(k,vol,extra){
  const L=SND_FX[k],A=LB.audio;if(!L||!A.ctx||!A.sound)return false;
  const t=A.now();if(!sndFire(k,SND_GAP[k]||SND_GAP.def))return true;
  let ok=false;
  for(const c of extra?L.concat([extra]):L){if(!A.has(c[0]))continue;
    const r=Array.isArray(c[2])?c[2][0]+Math.random()*(c[2][1]-c[2][0]):c[2]||1;
    const h=A.play(c[0],{vol:c[1]*SFX_MASTER*(vol==null?1:vol),rate:r,when:t+(c[3]||0)});if(h){ok=true;const m=SND_MAX[c[0]];if(m)h.stop(t+(c[3]||0)+m,SND_MAX.fade)}}
  return ok}
/* quand : décalage (s) avant l'impact où le geste se voit, par sorte de menace (lancer de l'égaré) */
const LAUNCH={ecorce:[.45,'launchBark'],thorn:[.6,'launchThorn'],back:[P1.roses.rose.dard,'launchThorn'],rose:[.6,'launchRose'],liane:[.5,'launchVine'],lianeB:[.5,'launchVine'],lianeR:[.45,'vineWhip'],bram:[P1.rage1.fly,'launchThorn'],brose:[P1.rage1.fly,'launchRose']};
const COUNTER={bell:'cBell',shards:'cShards',ray:'cRay',wave:'cWave',petals:'cPetals',r1:'cR1',r2:'cR2',fin:'cFin'};
/* la garde cède (tenue trop longue) : le verre du dôme se brise, comme au C2 */
function guardSfx(z){if(S.crush!==z.db){z.db=S.crush;if(S.crush)sfx('domeBreak')}}   /* tout tenir qui casse (raté ou fatigue) : le dôme se brise, un seul son */
/* le vortex, phases II et III : rien sans maintien ; la boule pleine crépite */
function vtxSfx(th){if(th.vx==null)return;if(!th.sv){th.sv=1;sfx('vortex')}if(!th.s2&&gt>=th.ti-dgv().act){th.s2=1;sfx('crackle')}}
const STEP_EVERY=.55;   /* un pas toutes les 0,55 s à l'approche d'un villageois (la marche dure SP.p1.walk) */
/* ---------- phase I : lit l'état et joue ce qui vient de changer (appelée à chaque image, hors pause) ---------- */
/* vie du combat : toutes les IDLE.gap[0] à IDLE.gap[1] s de jeu, un grognement ou un craquement de la phase (jamais pendant une garde tenue : seulement hors cinématique) */
const IDLE={gap:[4,8],p1:['idleG1','idleG2','idleWood','idleG1'],p2:['idleMass','idleWood','idleMass'],p3:['idleStump','idleWood','idleStump'],p3b:['idleDeer','idleStump','idleDeer']};
function idleSfx(){if(S.mode!=='play')return;
  if(!(S.idleT>0)){S.idleT=gt+IDLE.gap[0]+Math.random()*(IDLE.gap[1]-IDLE.gap[0]);return}
  if(gt<S.idleT)return;S.idleT=gt+IDLE.gap[0]+Math.random()*(IDLE.gap[1]-IDLE.gap[0]);
  const L=S.ph===3?(S.part===2?IDLE.p3b:IDLE.p3):S.ph===2?IDLE.p2:IDLE.p1;sfx(L[Math.floor(Math.random()*L.length)])}
/* la forêt pousse : après la première rage des égarés ; en Difficile, un arbre de plus à chaque rage */
function foretSfx(){if(S.mode!=='play')return;const r=Math.max(S.foretT==null?-9:S.foretT,S.dk==='hard'&&S.ragesN&&S.rageT!=null?S.rageT:-9);if(r>0&&S.fsx!==r){S.fsx=r;if(gt-r<.25)sfx('grow')}}
function sfxStep(){idleSfx();foretSfx();
  if(S.ph===2)return sfxStep2();
  if(S.ph===3)return sfxStep3();
  if(!LB.audio.ctx)return;const z=S.sx||(S.sx={pt:S.pressT,chg:-9,perf:0,cnt:null,roar:null,burn:null,dead:false,ko:0,ar:[],ag:[],fl:[],is:[]});
  const m=S.mode;
  if(m==='intro'){introSfx(z);return}
  if(m!=='play'&&m!=='ko'&&m!=='dead')return;
  /* le geste : appui = la garde se lève ; tenir = la lumière se charge */
  if(S.pressT!==z.pt){z.pt=S.pressT;if(m==='play')sfx('raise')}guardSfx(z);
  if(S.held&&gt-S.pressT>=REL.min&&z.chg!==S.pressT){z.chg=S.pressT;sfx('charge')}
  /* les menaces : lancer, pas des villageois, résultat */
  for(const th of S.th){
    const lc=LAUNCH[th.k];
    if(lc&&!th.sl&&!th.res&&gt>=th.ti-lc[0]){th.sl=1;if(gt<th.ti+.3){sfx(th.seed?'seed':lc[1]);if(!th.seed&&th.k!=='bram'&&th.k!=='brose')sfx((z.vn=(z.vn||0)+1)%2?'egareEffort':'egareEffort2')}}   /* l'égaré qui lance pousse un effort (une voix sur deux) */
    if(th.k==='hid'&&leapOn(th)&&!th.res){const Lp=leapT();if(!th.sT&&gt>=th.ti-Lp.pre){th.sT=1;if(gt<th.ti)sfx('sol')}if(!th.sJ&&gt>=th.ti-Lp.air){th.sJ=1;if(gt<th.ti)sfx('slap')}}   /* transformation : le sol gronde ; bond : claquement du départ */
    if(!th.res&&(th.k==='vill'||th.k==='hid')){
      const walking=th.learn?(gt<th.t0+P1.learn.arrive||(S.held&&(th.p||0)>0&&(th.p||0)<1)):(gt>=th.ti-P1.walk&&gt<th.ti-.2);
      if(walking&&gt>=(th.sstep||0)){th.sstep=gt+STEP_EVERY;sfx('stepLeaf')}}
    /* Semis : le sol gronde quand la poche de sève s'ouvre. Rage 1 : l'égaré frappe le sol, la ronce en colimaçon sort (une fois) ; chaque épine ou la rose part de sa tête (LAUNCH) */
    if(th.k==='bram'&&th.seed&&!th.res&&!th.ss2&&gt>=th.ti-RGT.tell.lead){th.ss2=1;if(gt<th.ti)sfx('sol')}
    if(th.k==='bram'&&!th.seed&&!th.i&&!th.ss1&&gt>=th.st+P1.rage1.coil.t0){th.ss1=1;if(gt<th.ti)sfx('slap')}
    if(th.res&&!th.sr&&!(S.choc&&S.choc.th===th)){th.sr=1;resultSfx(th,z)}}
  if(S.perfects>z.perf)z.perf=S.perfects;
  /* Semis (Difficile) : une épine bloquée parfaitement brûle sa graine */
  if(S.burn!==z.burn){z.burn=S.burn;if(S.burn)sfx('burn')}
  /* les égarés qui arrivent : racines puis éveil, rage, contres */
  const A=P1.arrive;
  for(let i=0;i<9;i++){const a=S.arr[i];if(a<-50||a>1e8)continue;
    if(!z.ar[i]&&gt>=a+A.walk){z.ar[i]=1;sfx('roots')}
    if(!z.ag[i]&&gt>=a+A.walk+A.roots){z.ag[i]=1;sfx('awaken')}}
  if(S.roar!==z.roar){z.roar=S.roar;if(S.roar)sfx('rage')}
  if(S.cfx&&S.cfx!==z.cfx){z.cfx=S.cfx;sfx('cGo')}
  if(S.cnt&&S.cnt.hit&&S.cnt!==z.cnt){z.cnt=S.cnt;const k=S.cfx&&COUNTER[S.cfx.kind];if(k)sfx(k);if(S.cfx&&S.cfx.kind==='r2')sfx('thunder');if(m!=='ko'){sfx('bossHit');sfx('egareHurt')}}   /* tonnerre : rage 2 (foudre) seulement ; la rage 1 a ses propres sons (GC3S) */
  gcSfx(z);
  /* rage : la nuit tombe (voile ; procession : la cloche fêlée sonne), la voûte de ronces casse et tombe après la foudre */
  {const r=S.ser&&S.ser.rage?S.ser:null;if(r&&z.rv!==r){z.rv=r;z.rvT=r.th[0].st;z.rvB=r.rage===2&&!r.fin}
   if(z.rvT!=null&&gt>=z.rvT+RGT.veil.r2[0]){if(z.rvB)sfx('towerBell');z.rvB=false}
   if(z.rvT!=null&&gt>=z.rvT+RGT.veil.r1[0]+.6){z.rvT=null;sfx('veil')}
   const c=S.cfx;if(c&&c.ser&&c.ser.rage&&!c.ser.fin&&z.rf!==c&&gt>=c.t0+P1.riposte.hitRage+.4){z.rf=c;sfx('rootsBreak')}}
  if(m==='dead'&&!z.dead){z.dead=true;sfx('defeat')}
  if(m==='ko')koSfx(z)}
/* résultat d'une menace (th.res fixé par la logique) */
function resultSfx(th,z){const r=th.res,k=th.k;
  if(r==='miss'){sfx('hurt');if(th.tot!=null)sfx(BURST3[th.sp]||'barkBreak',.7);return}   /* relâché trop tôt : la boule éclate sur lui */
  if(r==='bad'){sfx('villFall');return}
  if(th.g==='pass'){if(k==='p3'){sfx('barkBreak');sfx(BURST3[th.sp])}return}   /* passage de la Boule : tenir ne fait aucun bruit de parade ; phase III : les bois s'écrasent sur le dôme */
  if(r==='err'){sfx('block');sfx('roseBurst');return}
  if(r!=='ok')return;
  if(th.g==='rose')return;   /* la rose passe sans toucher le Veilleur */
  if(th.g==='rel'){if(th.vtx)sfx(BURST3[th.sp]||'barkBreak');   /* vortex : la boule éclate, le bruit du matériau du sort */
    sfx('release');sfx('sleep');return}
  sfx('block');   /* le tintement du parfait est commun (LB.parfait) */
  if(k==='ecorce')sfx('barkBreak');
  else if(k==='thorn'||k==='back'||k==='bram')sfx('thornStick');
  else if(k==='p3')sfx(groundTap3(th)?'rootsBreak':BLOC3[th.sp]||'barkBreak',.8);
  else if(k==='liane'||k==='lianeB')sfx('vineDrop');
  else if(k==='hid'||k==='racine'||k==='etr'||k==='trap')sfx('rootsBreak');
  else if(k==='fouet')sfx('vineWhip');
  else if(k==='gland')sfx('barkBreak')}
/* ---------- phase II : même lecture de l'état S, bruitages du stock (aucun fichier nouveau) ---------- */
const LAUNCH2={ball:[SP.p2.boule.fly,'launchVine'],pass:[.6,'launchVine'],fouet:[.45,'launchVine'],racine:[.5,'sprout'],etr:[.5,'sprout'],trap:[.5,'sprout'],gland:[.4,'launchBark']};
/* efforts de combat : par sort, [secondes depuis le départ du sort, effet] (marcheur, boule) ; ou, par coup, [décalage avant le coup, effet, un coup sur n] (fouet, racine, étreinte, glands) */
const CAST2={marcheur:[[.2,'chefEffort2'],[.6,'massEffort']],vfinal:[[.2,'chefEffort2'],[.6,'massEffort']],boule:[[1.3,'chefEffort1'],[3.4,'chefEffort2'],[3.5,'massEffort']]};
const CASTH2={fouet:[-.1,'chefEffort1',2],racine:[-.45,'chefEffort2',9],etreinte:[-.45,'chefEffort1',9],glands:[-.45,'chefEffort1',9]};
const COUNTER2={boule:'cShards',onde:'cWave',rage:'cR1',ult:'cFin'};
/* contres des sorts simples (planche c3-contres v3) : [temps de la planche (s), effet], fichiers de la racine de sounds/ seulement ; le coup porté (cImpact) part de lui-même à chaque impact ; aucun tonnerre */
const CTR2S={liens:[[.55,'ignite'],[1.15,'burn'],[1.5,'rootsBreak'],[1.65,'rootsBreak'],[1.8,'rootsBreak'],[1.82,'barkBreak'],[2.5,'sprout']],
  fouet:[[.45,'burn'],[.8,'launchVine'],[1.08,'vineWhip'],[1.09,'barkBreak']],
  pluie:[[.55,'rootsBreak'],[.6,'chime'],[1.25,'chime'],[1.45,'chime'],[1.65,'chime']]};
/* la branche maîtresse (contres de rage, ultime en Facile et Normal) : [secondes après l'impact de la foudre, effet] ; whack / fall : P2.branch */
const BR2S={r1:[[.03,'barkBreak'],['w0','staff'],[.8,'vineDrop']],r2:[[.03,'barkBreak'],['w1','staff'],['f','staff'],['f','rootsBreak']],ult:[['u','barkBreak'],['uf','staff'],['uf','rootsBreak']]};   /* sons de la racine et de phase2/ (chargés en phase II) */
function ctrSfx2(z){const cf=S.cfx,B=SP.p2.branch,H=SP.p2.big.hit;
  if(cf&&S.mode==='play'&&CTR2S[cf.kind]){const H2=D2.ctrHits(cf.kind);if(z.cs!==cf){z.cs=cf;z.cf={}}const u=gt-cf.t0+SP.p2.ctr.off;
    CTR2S[cf.kind].forEach(([a,k],j)=>{if(u>=a&&!z.cf['s'+j]){z.cf['s'+j]=1;if(u-a<.25)sfx(k)}});
    H2.forEach(([a,,k],j)=>{if(u>=a&&!z.cf['h'+j]){z.cf['h'+j]=1;if(u-a<.25)sfx('cImpact',k||1)}})}
  const at=a=>a==='w0'?B.whack[0]:a==='w1'?B.whack[1]:a==='f'?B.fall:a==='u'?B.ult:a==='uf'?B.ult+B.fall:a;
  const run=(key,t0,L)=>{if(t0==null)return;const u=gt-t0-H;L.forEach(([a,k],j)=>{const id=key+j,v=at(a);if(u>=v&&!z.br[id]){z.br[id]=1;if(u-v<.25)sfx(k)}})};
  z.br=z.br||{};run('a',S.brk.r1,BR2S.r1);run('b',S.brk.r2,BR2S.r2);if(S.mode==='ko'&&S.brk.r2==null)run('c',S.koT,BR2S.ult)}
/* contres sans foudre (29-contres-rage.js), aux instants de l'image (GC3_T) : [s depuis le départ du contre, effet, force] */
const GC3S=(T=>({egares:[[T.egares.meche[0],'ignite'],[T.egares.voute[0],'burn'],...T.egares.coups.flatMap((a,i)=>[[a,i%2?'barkBreak':'rootsBreak',i?.8:1],[a+.03,'fall',.7]])],
  chef:[...T.chef.casse.map(a=>[a,'barkBreak',.8]),...T.chef.coups.map((a,i)=>[a,i%2?'barkBreak':'rootsBreak',i?.8:1]),[T.chef.coups[0]+.02,'staff']],
  souche:[[T.souche.racine[0],'ignite'],[T.souche.racine[1]-.2,'burn'],[T.souche.coups[0],'split'],[T.souche.coups[1],'barkBreak'],[T.souche.coups[2],'split'],[T.souche.coups[2]+.02,'rootsBreak']],
  cerf:[...T.cerf.sonne.flatMap((a,i)=>[[a,'crack',[1,1,1.3][i]],[a,'towerBell',[1.6,1.6,2.2][i]]]),[T.cerf.sonne[0]+.06,'feuilles'],[T.cerf.coups[0],'barkBreak'],[T.cerf.coups[1],'barkBreak'],[T.cerf.coups[2],'rootsBreak']]}))(GC3_T);
function gcSfx(z){const q=GC3.quel(gt);if(!q)return;if(z.gc!==S.cfx){z.gc=S.cfx;z.gcn={}}GC3S[q[0]].forEach(([a,k,v],j)=>{if(q[1]>=a&&!z.gcn[j]){z.gcn[j]=1;if(q[1]-a<.25)sfx(k,v)}})}
const BIGCN={rage:1,ult:1};   /* contres de rage et ultime ; le tonnerre seulement où la foudre tombe : les rages */
let ENT2L=null;
function sfxStep2(){
  if(!LB.audio.ctx)return;const z=S.sx||(S.sx={pt:S.pressT,chg:-9,perf:0,cnt:null,cfx:null,roar:null,dead:false,ko:0,i:{},gs:{},q:[]});
  const m=S.mode,I=SP.p2.intro;
  if(m==='intro'){const ct=gt-S.cineT0;
    /* chaque pas pèse ; il voit les siens, rugit, plante son bâton à deux mains ; trois à-coups, les ronces se serrent, il rugit encore */
    z.en=z.en||{};ENT2L=ENT2L||D2.ENT2.PAS.flatMap((a,i)=>[[a,'stepLeaf'],[a+.01,'slap',.5+.08*i]]).concat([[I.cri,'chefRoar'],[I.plante-.6,'chefEffort2'],[I.plante,'staff'],[I.plante+.02,'sol'],[I.plante+.5,'moan'],[I.coups[0]-.35,'merge'],[I.pese-1.3,'roots'],[I.pese,'rootsBreak'],[I.pese+.02,'chefEffort2'],[I.rug,'chefRoar'],[I.rug+.05,'rage'],[6.95,'lash'],[7.95,'chefGrab'],[8.26,'lashB'],[8.5,'chefHurt',.8],[8.76,'burst',.9]],I.coups.flatMap(a=>[[a-.05,'chefEffort1'],[a,'massEffort']]));
    ENTSON(z,ct,ENT2L);return}
  if(m!=='play'&&m!=='ko'&&m!=='dead')return;
  if(S.pressT!==z.pt){z.pt=S.pressT;if(m==='play')sfx('raise')}guardSfx(z);
  if(S.held&&gt-S.pressT>=REL.min&&z.chg!==S.pressT){z.chg=S.pressT;sfx('charge')}
  for(const th of S.th){const lc=LAUNCH2[th.k];
    if(lc&&!th.sl&&!th.res&&gt>=th.ti-lc[0]){th.sl=1;if(gt<th.ti+.3)sfx(lc[1])}
    if(!th.res&&th.vtx)vtxSfx(th);
    if(!th.res&&(th.k==='vill'||th.k==='hid')&&gt>=th.ti-SP.p2.walk&&gt<th.ti-.2&&gt>=(th.sstep||0)){th.sstep=gt+STEP_EVERY;sfx('stepLeaf')}
    if(th.k==='racine'&&th.ser&&th.ser.fin&&!th.ss2&&gt>=th.ti-RGT.tell.lead){th.ss2=1;if(gt<th.ti)sfx('sol')}   /* ultime : le sol gronde sous la racine (annonce commune, 27-rages.js) */
    if(th.res&&!th.sr&&!(S.choc&&S.choc.th===th)){th.sr=1;resultSfx(th,z)}
    /* la voix du chef : un effort au geste de chaque sort, la masse pousse avec lui */
    if(th.st!=null){const key=th.st+th.sp,cs=CAST2[th.sp],ch=CASTH2[th.sp];
      if(cs&&!z.gs[key]&&gt>=th.st){z.gs[key]=1;cs.forEach(([a,k])=>z.q.push([th.st+a,k]))}
      if(ch&&!th.vc&&!th.res&&gt>=th.ti+ch[0]){th.vc=1;const n=z.gs[key]=(z.gs[key]||0)+1;if(gt<th.ti+.2&&(n-1)%ch[2]===0)sfx(ch[1]);if(n===1&&th.sp==='racine')sfx('massEffort')}}}
  for(let i=z.q.length-1;i>=0;i--)if(gt>=z.q[i][0]){const k=z.q[i][1];z.q.splice(i,1);sfx(k)}
  if(S.perfects>z.perf)z.perf=S.perfects;
  if(S.roar!==z.roar){z.roar=S.roar;if(S.roar){sfx('rage');sfx('chefRoar')}}
  if(S.cfx&&S.cfx!==z.cfx){z.cfx=S.cfx;sfx('cGo')}
  /* rages : la nuit tombe (voile), la cage de bras ou la ramure casse après la foudre */
  {const r=S.ser&&S.ser.rage&&S.ser.b0!=null?S.ser:null;if(r&&z.rv!==r){z.rv=r;z.rvT=r.b0+RGT.v2[r.fin?'fin':r.rage===1?'r1':'r2'][0]+.4}
   if(z.rvT!=null&&gt>=z.rvT){z.rvT=null;sfx('veil')}
   const c=S.cfx;if(c&&c.ser&&c.ser.rage&&!c.ser.fin&&z.rf!==c&&gt>=c.t0+SP.p2.big.hit+.4){z.rf=c;sfx('rootsBreak')}}
  ctrSfx2(z);gcSfx(z);
  if(S.cnt&&S.cnt.hit&&S.cnt!==z.cnt){z.cnt=S.cnt;const k=COUNTER2[S.cnt.cn];if(k)sfx(k);if(BIGCN[S.cnt.cn]){if(S.cnt.cn==='rage')sfx('thunder');sfx('chefCry')}else sfx('chefHurt');sfx('bossHit');sfx('massHurt')}
  if(m==='dead'&&!z.dead){z.dead=true;sfx('defeat')}
  if(m==='ko')finSfx2(z)}
/* fin de la phase II : la foudre, les ronces, le cri, le bâton dans la souche, la chute, les pas, le dernier coup qui ne part pas, les genoux, le bâton au sol, les profondeurs (instants : SP.p2.fin) */
const S4C=CHEF3.S4,FIN2_S=(F=>[[SP.p2.big.hit+.05,'chefCry'],...F.ronces.map(a=>[a,'rootsBreak']),[F.rug-.12,'chefRoar'],[F.plante,'staff'],[F.plante+.2,'chefEffort1'],[F.lache,'massTear'],[F.lache+.1,'chefHurt'],[F.sol,'staff'],[F.sol+.03,'fall'],
  [F.sol+.75,'chefEffort2'],[F.pas1[1],'staff'],[F.pas2[1],'staff'],[F.arme-.3,'chefCall'],[F.perd,'chefMoan'],[F.genou,'kneel'],[F.genou+.02,'fall'],[F.baton[1],'staff'],[S4C.yeux,'chefPart'],[S4C.charge,'under'],[S4C.front[0]+.55,'slabs'],[S4C.cabre[0]+.05,'burst'],[S4C.cabre[1],'rattle'],[S4C.plonge[0]+.3,'land',.75],[S4C.plonge[1],'vineDrop']].sort((a,b)=>a[0]-b[0]))(SP.p2.fin);
function finSfx2(z){const u=gt-S.koT;z.f2=z.f2||0;while(z.f2<FIN2_S.length&&u>=FIN2_S[z.f2][0])sfx(FIN2_S[z.f2++][1])}
/* ---------- phase III : même lecture de l'état S, bruitages du stock (aucun fichier nouveau) ---------- */
const COUNTER3={rage:'cR1',ult:'cFin'};
/* contres des sorts simples (planche c3-contres v3) : [temps de la planche (s), effet] ; le coup porté (cImpact) part de lui-même à chaque impact (D3.ctrHits) */
const CTR3={ronce:[[.62,'sprout'],[1.1,'idleWood'],[1.62,'vineWhip'],[1.64,'barkBreak']],ronde:[[.4,'spin'],[.8,'stepLeaf'],[1.3,'spin']],
  vesse:[[.35,'chime'],[.85,'spore'],[1.4,'sporeBig'],[1.85,'spore'],[2.3,'spore']],bougies:[[.62,'ignite'],[.82,'burn'],[1.17,'barkBreak']],
  essaim:[[.35,'chime'],[.7,'swarm'],[1.4,'spark'],[1.6,'chime'],[1.8,'spark']],arche:[[.35,'idleWood'],[.8,'roots'],[1.32,'rootsBreak']],
  fleur:[[.38,'cPetals'],[.75,'swarm'],[1.45,'chime']],rafale:[[.35,'spin'],[.7,'gust'],[1.14,'gust']]};
/* part : la boule du vortex renvoyée (RVT, 48-p3-fx.js) quitte la lanterne ; elle tournoie, siffle, puis éclate sur la tête du boss avec le bruit de sa matière */
CTR3.vesseC=CTR3.vesse;
function ctrSfx(z){const cf=S.cfx;if(!cf||cf.ser.rage||cf.ser.fin)return;const H=D3.ctrHits(cf.kind,cf.ser);if(!H)return;
  if(z.cs!==cf){z.cs=cf;z.cf={}}const u=gt-cf.t0+H.off;
  (H.part!=null?[[Math.max(.02,H.part-.75),'spin'],[H.part,'launchVine'],[H.hits[0][0],BURST3[cf.ser.th[cf.ser.th.length-1].sp]||'barkBreak']]:CTR3[cf.kind]||[]).forEach(([a,k],j)=>{if(u>=a&&!z.cf['s'+j]){z.cf['s'+j]=1;if(u-a<.25)sfx(k)}});
  H.hits.forEach(([a,,k],j)=>{if(u>=a&&!z.cf['h'+j]){z.cf['h'+j]=1;if(u-a<.25)sfx('cImpact',k||1)}})}
/* sorts de la phase III : [avance sur le contact (s), effet] par sort (th.sp) ; troisième et quatrième valeurs : avance et effet quand le sort l'entoure ou le presse (tenir), dès que l'image le montre ; une menace n'a pas de lanceur, le bruit part de la scène */
const LAUNCH3={semis:[.5,'sprout',1.5],semisC:[.3,'hoof',1.5,'sprout'],ronde:[.6,'spin',1.6],ves:[.35,'spore',1.2],vesC:[.42,'hoof',1.2,'spore'],ports:[.9,'carrier'],luc:[.5,'launchBark',1.6,'swarm'],bois:[.5,'launchVine'],chg:[.6,'hoof',1.2,'petales'],brame:[1.2,'deerCall'],
  rage1s:[.1,'fist'],rage2s:[.1,'fist'],ults:[.1,'fist'],rage1c:[.1,'hoof'],rage2c:[.1,'hoof'],ultc:[.1,'hoof']};
/* ce qui se brise sur la garde quand un coup simple est bloqué : la matière du sort */
const BLOC3={semis:'rootsBreak',semisC:'rootsBreak',vesC:'spore',ves:'spore',ronde:'cPetals',luc:'barkBreak',bois:'barkBreak',chg:'barkBreak'};
const BURST3={semis:'vineWhip',semisC:'vineWhip',vesC:'sporeBig',ronde:'cPetals',ves:'sporeBig',ports:'carrier',luc:'swarm',bois:'vineWhip',chg:'hoof',brame:'deerCall',rage1s:'fist',rage2s:'fist',ults:'fist',rage1c:'hoof',rage2c:'hoof',ultc:'hoof'};
/* les taps de rage de la souche qui sortent du sol (mêmes temps que les scènes de 48-p3-fx.js) */
const RAGE3S={rage1s:1,rage2s:1,ults:1};
/* sons des rages de la phase III, en s depuis le départ de la rage (mêmes temps que les scènes de 48-p3-fx.js) : la cloche fêlée de la tour à l'entrée de la souche (une fois),
   puis pour le cerf le brame, la harde qui sort, la nuit qui tombe, les cerfs qui bondissent et se brisent en feuilles, la harde qui charge, le sol qui gronde sous le coup de sabot */
const RAGE3CUE={rage1s:()=>[[RGT.bell.r1,'towerBell']],rage2s:()=>[[RGT.bell.r2,'towerBell']],ults:()=>[[RGT.bell.fin,'towerBell']],
  rage1c:()=>{const R=SP.p3b.rage1c,V=RGT.vc,ch=R.hold[1];return[[HARDE3[0],'harde'],[R.hold[0][1]-1.2,'deerCall'],[V.r1[0],'veil'],[R.hold[0][1]-RGT.tell.lead,'sol']]
    .concat(R.stomps.map(t=>[t-V.bond,'harde']),R.stomps.map(t=>[t,'feuilles']),[[ch[0],'harde'],[ch[0]+.5,'harde'],[ch[1],'feuilles']])},
  rage2c:()=>{const R=SP.p3b.rage2c;return[[HARDE3[1],'harde'],[RGT.vc.r2[0]+.6,'veil'],[R.stomp-RGT.tell.lead,'sol']]},
  ultc:()=>{const R=SP.p3b.ultc;return[[HARDE3[1],'harde'],[HARDE3[2],'harde'],[RGT.vc.fin[0]+.6,'veil'],[R.hold[1][0],'harde'],[R.hold[1][1],'feuilles']]}};
const HARDE3=[.6,.4,1];   /* la harde sort du fond : rage 1, rage 2 et ultime (deuxième vague) */
function rageCue3(z){const r=S.ser&&S.ser.rage&&S.ser.th.length&&RAGE3CUE[S.ser.th[0].sp]?S.ser:null;if(!r)return;
  if(z.rq!==r){z.rq=r;z.rqL=RAGE3CUE[r.th[0].sp]();z.rqD={}}const u=gt-r.th[0].st;
  z.rqL.forEach(([a,k],j)=>{if(u>=a&&!z.rqD[j]){z.rqD[j]=1;if(u-a<.25)sfx(k)}})}
/* mort du cerf (planche c3-cerf-fin), aux instants de l'image : [s depuis le contre, effet, volume]. Son dernier brame est muet : un souffle, jamais de voix */
const FIN3CUE=(F=>[[F.pose,'hoof'],[F.pose,'fist',.7],[F.pose+.75,'hoof',.6],[F.brame+.3,'idleDeer',.8],[F.l1,'barkBreak',.7],[F.l2,'barkBreak',.8],[F.l3,'rootsBreak',.7],[F.lant,'lantFall'],[F.lant+.28,'lantFall',.5],
  [F.genou,'fist',.7],[F.flanc,'deerFall'],[F.flanc+.12,'feuilles'],[F.tete,'fist',.5],[F.tete+.35,'idleDeer',.6],[F.pousse,'sprout',.7],[F.pousse+1,'sprout',.5],[F.marche[0]+.3,'stepLeaf'],[F.marche[0]+.85,'stepLeaf'],[F.marche[0]+1.4,'stepLeaf'],[F.marche[0]+1.95,'stepLeaf']]
  .concat(Array.from({length:F.glasN},(_,i)=>[F.glas+i*F.glasP,'knell'])))(SP.p3b.ultc.f);
function groundTap3(th){const Q=SP.p3a,r=Math.round((th.ti-th.st)*100)/100,L=th.sp==='rage1s'?[Q.rage1s.fists[1]].concat(Q.rage1s.roots):th.sp==='rage2s'?Q.rage2s.slamR.concat([Q.rage2s.trap]):th.sp==='ults'?Q.ults.roots:null;return!!L&&L.some(t=>Math.abs(t-r)<.03)}
let ENT3L=null;
/* de la souche au cerf (53-scene-naissance.js) : la foudre, son bras claque, la nuit ; deux yeux, un clignement, elle gronde, éclate, il se cabre, brame et retombe (secondes depuis le départ du contre) */
const NAISL=(N=>[[N.nuit[0]-.1,'fist',.7],[N.nuit[1],'veil'],[N.yeux,'gleam'],[N.clin,'gleam2'],[N.gronde[0],'strain'],[N.eclat-.05,'birth'],[N.brame[0],'bellow'],[N.choc,'land'],[N.choc+.03,'hoof'],[N.choc+.28,'breath'],[N.choc+1.78,'breath',.9]])(SP.p3a.naiss.film);
/* le cerf en combat (54-scene-cerf.js) : il souffle, gratte, s'ébroue ; chaque contre simple le chasse en arrière */
function cerfSfx(z){if(S.part!==2||S.mode!=='play')return;const V=CERF3.vie();
  if(V.hit>0&&z.ch!==V.hit){z.ch=V.hit;if(gt-V.hit<.25)sfx('cHurtDeer')}
  if(!V.geste)return;if(z.cg!==V.t0){z.cg=V.t0;z.cn=0}
  if(V.geste==='gratte'){while(z.cn<V.R.length&&gt>=V.t0+V.R[z.cn][0]){z.cn++;sfx('paw')}}
  else if(!z.cn&&gt>=V.t0+CERF_T.ebroue.at){z.cn=1;sfx('breath',V.geste==='ebroue'?1:.7)}}
function sfxStep3(){
  if(!LB.audio.ctx)return;const z=S.sx||(S.sx={pt:S.pressT,chg:-9,perf:0,cnt:null,cfx:null,roar:null,dead:false,ko:0,i:{}});
  const m=S.mode,R=SP.p3a.reveil;
  if(m==='intro'){const ct=gt-S.cineT0;
    /* ses yeux se rouvrent, il tire son bâton, se relève, boite, trois coups de cloche fêlée, plante ; les mains de racines frappent le sol, la souche se hisse en trois efforts, rugit et abat ses poings */
    z.en=z.en||{};ENT3L=ENT3L||[[R.yeux,'awaken'],[R.tire,'chefGrab'],[R.bute,'fist',.5],[R.genou+.6,'chefPull'],[R.r[0]-.82,'chant'],...R.r.map(a=>[a,'crack']),[R.plante,'fist'],[R.plante+.02,'circle'],[R.perce,'stump'],[R.mains[0][0]+.1,'chefPart'],
      ...R.mains.flatMap(([a,b])=>[[a,'roots'],[b,'fist',.8]]),...R.efforts.flatMap(([a,b])=>[[a,'idleStump'],[b,'barkBreak',.7]]),[R.eveil+.24,'awaken'],[R.cri,'stumpRoar'],[R.abat,'fist'],[R.abat+.02,'sol'],...D3.ENT3.PF.concat(D3.ENT3.PN).map(p=>[p[0],'stepLeaf'])];
    ENTSON(z,ct,ENT3L);
    return}
  if(m!=='play'&&m!=='ko'&&m!=='dead'&&m!=='trans')return;
  if(m==='play'&&S.pressT!==z.pt){z.pt=S.pressT;sfx('raise')}guardSfx(z);
  if(S.held&&gt-S.pressT>=REL.min&&z.chg!==S.pressT){z.chg=S.pressT;sfx('charge')}
  for(const th of S.th){const lc=LAUNCH3[th.sp];
    /* appel du tenir (sonore, avec son pendant visuel dans 28-p1-render.js) : une note au début de la tenue, puis un tic à chaque pulsation, plus aigu au moment de relâcher */
    if(th.hs!=null&&!th.res){if(th.g==='tap'){if(!th.s1&&gt>=th.hs){th.s1=1;sfx('tapCue')}}else if(th.g==='pass'){if(!th.s1&&gt>=th.hs-(th.sig||0)){th.s1=1;sfx('holdOn')}}else if(th.g==='rel'){if(!th.s1&&gt>=th.hs-(th.sig||0)){th.s1=1;sfx('holdOn')}
      if(th.vtx)vtxSfx(th);
      else if(!th.s2&&gt>=th.ti-.2){th.s2=1;sfx(BURST3[th.sp]||'holdNow');sfx('holdNow',.5)}   /* l'éclatement de la boule : le bruit du matériau du sort, plus la cloche aiguë du relâcher */}}
    if(lc&&!th.sl&&!th.res&&gt>=th.ti-(th.g!=='tap'&&lc[2]||lc[0])){th.sl=1;if(gt<th.ti+.3)sfx(th.g!=='tap'&&lc[3]||lc[1])}
    if(th.g==='tap'&&!th.ss2&&gt>=th.ti-RGT.tell.lead&&groundTap3(th)){th.ss2=1;if(gt<th.ti)sfx('sol')}   /* rages de la souche : le sol gronde sous la racine (annonce commune, 27-rages.js) */
    if(th.res&&!th.sr&&!(S.choc&&S.choc.th===th)){th.sr=1;resultSfx(th,z)}}
  /* rages de la souche : la nuit tombe sur le décor (voile) */
  {const r=S.ser&&S.ser.rage&&S.ser.th.length&&RAGE3S[S.ser.th[0].sp]?S.ser:null;if(r&&z.rv!==r){z.rv=r;z.rvT=r.th[0].st+RGT.v3[r.fin?'fin':r.rage===1?'r1':'r2'][0]}
   if(z.rvT!=null&&gt>=z.rvT){z.rvT=null;sfx('veil')}}
  rageCue3(z);   /* rages : cloche fêlée de la souche, harde du cerf */
  if(S.perfects>z.perf)z.perf=S.perfects;
  if(S.roar!==z.roar){z.roar=S.roar;if(S.roar){sfx('rage');sfx(S.part===2?'deerCall':'stumpRoar')}}   /* le rugissement de la rage : la souche rugit, le cerf brame (comme le cri du C1) */
  if(S.cfx&&S.cfx!==z.cfx){z.cfx=S.cfx;sfx('cGo')}
  ctrSfx(z);gcSfx(z);cerfSfx(z);
  if(S.cnt&&S.cnt.hit&&S.cnt!==z.cnt){z.cnt=S.cnt;const k=COUNTER3[S.cnt.cn];if(k){sfx(k);if(S.cnt.cn==='rage')sfx('thunder')}sfx('bossHit');if(S.part===2&&S.cnt.ser&&S.cnt.ser.rage)sfx('feuilles')}   /* au contre du cerf, la harde se défait en feuilles */   /* tonnerre : rages et ultime seulement (contres avec foudre) */
  if(m==='dead'&&!z.dead){z.dead=true;sfx('defeat')}
  if(m==='trans'){z.en=z.en||{};ENTSON(z,gt-S.transT,NAISL)}
  if(m==='ko'){const u=gt-S.koT;z.fd=z.fd||{};FIN3CUE.forEach(([a,k,v],j)=>{if(u>=a&&!z.fd[j]){z.fd[j]=1;if(u-a<.25)sfx(k,v)}})}}
/* fin de phase : bouclier, explosion, chute des égarés, glas de la tour */
function koSfx(z){const E=P1.end,u=gt-S.koT;
  if(u>=E.channel&&!(z.ko&1)){z.ko|=1;sfx('shieldCharge')}
  if(u>=E.boom&&!(z.ko&2)){z.ko|=2;sfx('shieldBoom');sfx('bossHit');sfx('egareHurt')}   /* l'onde de choc du dôme seule, plus de foudre (planche c3-boss-transitions) */
  if(u>=E.boom+.12&&!(z.ko&16)){z.ko|=16;sfx('rootsBreak')}   /* les racines de leur dos se rompent */
  for(let i=0;i<9;i++)if(u>=FIN1.sol(i)&&!z.fl[i]){z.fl[i]=1;sfx('fall')}   /* chacun touche le sol à son tour */
  z.en=z.en||{};FIN1_S.forEach(([a,k,v],j)=>{if(u>=a&&!z.en['f'+j]){z.en['f'+j]=1;if(u-a<.25)sfx(k,v)}})}
/* il se penche sur le dernier : la main, les bougies qui meurent, la main qui retombe, puis les trois glas (instants : SP.p1.end) */
const FIN1_S=(E=>[[E.main[0]+.2,'hand'],[E.eteint[0],'fallSigh'],[E.eteint[0]+.5,'out'],[E.lache+.75,'handFall'],[E.glas,'knell'],[E.glas+E.ecart,'knell',.85],[E.glas+2*E.ecart,'knell',.8]])(P1.end);
/* entrée de la phase : les pas des trois villageois, leurs bougies soufflées, les racines qui jaillissent, chaque coup au sol, le grondement (instants de ENT1) */
const ENTSON=(z,ct,L)=>L.forEach(([a,k,v],j)=>{if(ct>=a&&!z.en[j]){z.en[j]=1;if(ct-a<.25)sfx(k,v)}});
let ENT1L=null;
function introSfx(z){const I=P1.intro,ct=gt-S.cineT0;z.en=z.en||{};
  P1.groups[0].forEach((i,j)=>{const [a,d]=ENT1.Q0[i].vi;if(ct>=a&&ct<a+d&&ct>=(z.is[j]||0)){z.is[j]=ct+STEP_EVERY;sfx('stepLeaf')}});
  ENT1L=ENT1L||P1.groups[0].flatMap(i=>{const q=ENT1.Q0[i];return[[q.e,'candleOut'],[q.l+.3,'stepLeaf'],[q.p,'roots'],[q.p+.02,'barkBreak',.6],[q.p+.5,'awaken']]}).concat(ENT1.CH.filter(c=>c[0]>7).map(([a,f])=>[a,'slap',f]),[[7.6,'hum'],[I.step,'sol'],[I.cri[1],'rage'],[I.cri[2],'idleG2']]);
  ENTSON(z,ct,ENT1L)}
/* ---------- intro et outro du chapitre : secondes dans le carton (CINE3_D), sons de la table SND_FX ----------
   CUE3[intro|outro][carton] = liste [seconde, effet, force] ; un pas marche toutes les STEP_EVERY secondes. Les cartons durent au moins LB.CINE_T.min (6 s). */
const stepsAt=(a,b,e)=>{const o=[];for(let t=a;t<b-1e-6;t+=e||STEP_EVERY)o.push([+t.toFixed(2),'stepLeaf']);return o};
const CUE3={
  intro:[
    [[.1,'wind'],...stepsAt(.4,5.6,.7)],                                                                                      /* A : la forêt ; les trois bougies montent */
    [...stepsAt(.1,CT.b.arrive[2]),...CT.b.arrive.flatMap(a=>[[+(a+.62).toFixed(2),'villFall',.4],[+(a+CT.b.pose).toFixed(2),'sheaf']])],   /* B : le pas des porteurs, les genoux, les gerbes */
    [...CT.c.tir.map((a,i)=>[a,'bellDull',[1,.8,.5][i]]),[CT.c.chime,'chime']],                                               /* C : la cloche tire sur ses racines ; la clochette du Sonneur */
    [[CT.d.souffle-.3,'wind'],[CT.d.souffle,'candleOut'],[CT.d.tombe,'villFall'],[CT.d.perce-.25,'rumble',.8],[CT.d.perce,'burst',.85],[CT.d.tire[0],'lash'],[CT.d.tire[0]+.05,'pull'],[CT.d.noir[0]+.15,'thud'],
      [CT.d.yeux,'gleam',.85],[CT.d.autres,'gleam2',1.3],[CT.d.autres+.25,'gleam2'],[CT.d.autres+.45,'mob',.8],[CT.d.mort,'candleOut',.7]],   /* D : la rafale, la bougie, il tombe, les racines l'emportent ; deux yeux, puis tous les autres */
    [[.3,'swell'],...stepsAt(0,CT.e.walk),[CT.e.leve,'raise']]                                                                /* E : le Veilleur entre, lève sa lanterne */
  ],
  outro:[
    [...stepsAt(0,1.7),[1.7,'raise'],[CT.o1.spark,'spark'],[CT.o1.ig,'ignite'],[CT.o1.clochette[0],'chime']],                 /* 1 : il marche, la lanterne se rallume */
    [[.2,'morning'],...stepsAt(Math.min(...CT.o2.part)+.2,6.8,.5)],                                                           /* 2 : le matin, ils rentrent */
    [[.2,'towerLight',1.5],[CT.o3.film.eclat-1.02,'flame'],[CT.o3.film.eclat,'bigBell'],...[0,.4,.8].map(a=>[+(CT.o3.film.eclat+CT.o3.film.bougies[0]+a).toFixed(2),'candle',.75]),[CT.o3.film.eclat+.45,'windFar'],[CT.o3.film.plaine,'chimes']],   /* 3 : la lumière monte, la tour se rallume, la cloche, la plaine */
    [...CT.o4.glas.map(t=>[t,'knell']),[CT.o4.reponse,'chime']],                                                              /* 4 : la cloche ; le Sonneur s'arrête, écoute, répond */
    [[.1,'cold']],                                                                                                            /* 5 : le nord, le vent froid */
    [[.2,'book']]                                                                                                             /* 6 : le livre de glace */
  ]};
/* les cues de LB.cine : [avancement p du carton, fn] ; p = seconde / durée du carton */
const cues3=(k,i)=>{const d=Math.max(LB.CINE_T.min,CINE3_D[k][i]);return CUE3[k][i].map(([s,e,v])=>[s/d,()=>sfx(e,v)])};
