/* ---------- flux de la phase I : carte d'entrée, combat, fin, défaite ---------- */
/* Textes d'écran (validés par Kevin le 7 déc., récit seul, aucune aide de jeu ; titres « Les Égarés » / « The Lost » à confirmer par le projet Lore). */
const PH1={eye:()=>_('Phase I','Phase I'),boss:()=>_('The Lost','Les Égarés'),
  desc:()=>_('The village still leaves wreaths at the foot of the tower. The bell has fallen silent.',"Le village laisse encore des gerbes au pied de la tour. La cloche s'est tue."),
  end:()=>_('Where the silence of the lost is heard, a sound echoes far away.','Là où le silence des égarés se fait entendre, un bruit au loin résonne.'),
  dead:()=>_("The forest smothers the Watcher's last sounds.",'La forêt étouffe les derniers sons du Veilleur.')};
/* Phase II · La Ramure : titres provisoires (à confirmer par le projet Lore, comme « The Boughs » de la liste à signaler) ; textes de cartes validés par Kevin le 8 déc. */
const PH2={eye:()=>_('Phase II','Phase II'),boss:()=>_('The Boughs','La Ramure'),
  desc:()=>_('Through the foliage, known by his staff, the chief of the village steps forward.',"À travers les feuillages, reconnaissable à son bâton, le chef du village s'avance."),
  end:()=>_('After the chief falls, a dull sound echoes from the depths below.','Après la chute du chef, un bruit sourd résonne sous les profondeurs.'),
  dead:()=>_("The Boughs keep the Watcher's last sound.",'La Ramure garde le dernier son du Veilleur.')};
/* Phase III · Le Bois-Sourd : titres provisoires (à confirmer par le projet Lore, liste « à signaler » : Bois-Sourd / Deafwood) ; textes de cartes validés par Kevin le 8 déc. */
const PH3={eye:()=>_('Phase III','Phase III'),boss:()=>_('The Deafwood','Le Bois-Sourd'),
  desc:()=>_('Where the forest hears nothing any more, the stump awakens.',"Là où la forêt n'entend plus rien, la souche s'éveille."),
  end:()=>_('The stag kneels. The lantern rolls to the foot of the tower.',"Le cerf s'agenouille. La lanterne roule au pied de la tour."),
  dead:()=>_("The Deafwood keeps the Watcher's last sound.",'Le Bois-Sourd garde le dernier son du Veilleur.')};
const PHT={1:PH1,2:PH2,3:PH3};
const PHN=()=>PHT[S.ph||1];
function fresh(key,ph){const dk=BASE[key]||key,d=LB.diff.use(DIFFS[key]);
  if(ph===3)D3.build();   /* sprites du boss pré-rendus une fois, à l'entrée de la phase III */
  return Object.assign({ph:ph||1,dk,key,d,mode:'card',paused:false,hp:d.hp,hpMax:d.hp,bossHp:ph===3?d.bd.hp3:d.bd.hp,bossMax:ph===3?d.bd.hp3:d.bd.hp,part:1,wd:{},sps:[],pl:LB.hero.create(),held:false,tired:false,pressT:-9,
    hurtT:-9,shake:0,flashHit:0,rgE:0,perfects:0,th:[],ser:null,cnt:null,roar:null,nextAt:0,fall:[-9,-9,-9,-9,-9,-9,-9,-9,-9],ga:1,arr:[1e9,1e9,1e9,-99,-99,-99,1e9,1e9,1e9],learnN:0,runT:0,hits:0,cfx:null,sid:0,rc:0,di:{},g0:0,
    cortN:0,brk:{},learnDone:false,learnTh:null,burn:null,last:null,cleared:false,deadShown:false,deadT:0,koT:0},LB.rageState.fresh())}
function hud(){
  LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(LB.rageHp(S.d.bd,S.ph===3?3:1),LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:PHN().boss(),head:PHN().eye(),ward:_('Block','Bloquer'),player:LB.tx(CHAPTER.player)});
  LB.hud.track(S.ph||1,{trial:!!S.d.trial})}   /* Épreuve : frise masquée, phases fermées (comme au C1 et au C2) */
/* hauts faits (shared/js/31-feats.js) : difficulté de base et Épreuve de l'essai, passées à LB.feats.phase au départ de chaque phase */
const featRun=()=>({dk:S.dk,trial:!!S.d.trial});
let lastCard=null;
function showCard(o){lastCard=o;LB.card.show(o)}
function hideCard(){LB.card.hide();lastCard=null}
function showMenu(){
  const wasPlay=S.mode==='play';if(wasPlay)S.paused=true;
  if(S.mode==='ko'||S.mode==='dead'||S.mode==='won'){S.mode='menu';lastCard=null}
  hideCard2();LB.pause.hide();LB.menu.show(wasPlay||(S.mode==='card'&&!!lastCard))}
function hideCard2(){LB.card.hide()}
function hideMenu(){LB.menu.hide()}
/* cinématiques d'entrée et de fin (28-p1-render.js) : obligatoires la première fois, « Passer » ensuite (comme au C2) ; drapeau lb-ch3-cine-p1<in|out> */
const cineKey=k=>LB.key('cine-p'+(S.ph||1)+k),cineSeen=k=>LB.store.get(cineKey(k),'0')==='1';
/* intro du chapitre (80-cine.js) : jouée une fois (drapeau lb-ch3-intro, écrit à la fin ou au passage), puis seulement par ▶ Intro ; ensuite l'entrée de la phase I */
function startRun(key,noIntro){LB.pause.hide();S=fresh(key);LB.feats.phase(3,1,featRun());hideMenu();hud();const go=()=>{S.mode='intro';S.cineT0=gt;S.paused=false;$('skip').hidden=!cineSeen('in')};if(noIntro||INTRO3.seen())go();else{S.mode='card';INTRO3.play(go)}}
function endIntro(){if(S.mode!=='intro')return;LB.store.set(cineKey('in'),'1');$('skip').hidden=true;introCard()}
function endKo(){if(S.ph===3)LB.store.set(LB.key('end'),'1');   /* vraie fin vue : ouvre ▶ Outro */
  LB.store.set(cineKey('out'),'1');LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,(S.ph||1)+1)));$('skip').hidden=true;clearedCard()}
function skipCine(){if(S.mode==='intro')endIntro();else if(S.mode==='ko'&&!S.cleared){S.cleared=true;endKo()}}
function introCard(){S.mode='card';S.introCard=true;showCard({eye:PHN().eye(),title:PHN().boss(),desc:PHN().desc(),go:_('Start','Commencer'),onGo:beginPlay})}
function beginPlay(){hideCard();if(S.ph===3)S.sps=[];S.mode='play';S.paused=false;S.g0=gt;S.nextAt=gt+1.2;try{$('ward').focus({preventScroll:true})}catch(e){};hud()}
function die(){LB.feats.lost(3,S.ph||1);$('skip').hidden=true;S.mode='dead';S.deadT=gt;S.held=false;$('ward').classList.remove('down')}
function deathCard(){const tr=S.d.trial,o={eye:S.ph===3?_('Defeat · Phase III','Défaite · Phase III'):S.ph===2?_('Defeat · Phase II','Défaite · Phase II'):_('Defeat · Phase I','Défaite · Phase I'),title:PHN().boss(),desc:PHN().dead()+(tr?' '+_('Trial: one fall sends you back to Phase I.','Épreuve : une chute te renvoie à la phase I.'):''),
    go:tr?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:()=>tr?startRun(S.key,true):retryPhase(),onMenu:showMenu};
  if(!tr&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();retryPhase()}}   /* comme au C1 et au C2 : à chaque défaite sans aide (Facile, Normal), proposer l'aide visuelle */
  showCard(o)}
/* fin de phase : la I mène à la II (comme au C2, « Continuer ») tant que la II est ouverte ; sinon retour au menu */
function clearedCard(){const ph=S.ph||1,next=ph+1<=READY;
  showCard(Object.assign({eye:ph===3?_('Phase III cleared','Phase III terminée'):ph===2?_('Phase II cleared','Phase II terminée'):_('Phase I cleared','Phase I terminée'),title:PHN().boss(),desc:PHN().end()},
    next?{go:_('Continue','Continuer'),onGo:()=>enterPhase(ph+1),onMenu:showMenu}
    :ph===3?{go:_('Continue','Continuer'),onGo:S.d.trial?victory:playOutro,onMenu:showMenu}:{go:_('Menu','Menu'),onGo:showMenu}))}
/* fin de l'Épreuve (comme au C2) : pas d'outro, le tableau de la run (temps, coups reçus, parfaits) et le record ; le menu garde « ▶ Outro » (lb-ch3-end écrite à la chute du cerf) */
function victory(){LB.menu.update();
  const t=S.runT,key=LB.key('best-'+S.key),rec=+LB.store.get(key,0)||0,isRec=!rec||t<rec;if(isRec)LB.store.set(key,String(t));
  showCard({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots'),
    table:[[_('Time','Temps'),fmt(t)],[_('Hits taken','Coups reçus'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best','Record'),fmt(isRec?t:rec),true]],
    desc:isRec?_('New record. ','Nouveau record. '):'',go:_('Play again','Rejouer'),onGo:()=>startRun(S.key,true),onMenu:showMenu});
  lastCard=null}   /* la carte n'est pas reprise depuis le menu (pas de « Reprendre ») */
/* fin de la phase III : l'outro du chapitre (80-cine.js), puis le menu */
function playOutro(){hideCard();S.mode='card';OUTRO3.play(()=>{S.mode='menu';lastCard=null;LB.menu.show(false)})}
/* entrée dans une phase : PV du Veilleur soignés selon la règle commune (LB.healFor), cinématique d'entrée obligatoire la première fois */
function enterPhase(n,o){o=o||{};LB.parfait.reset();LB.pause.hide();const key=S.key,hp=S.hp,hm=S.hpMax,run={runT:S.runT,hits:S.hits,perfects:S.perfects};S=Object.assign(fresh(key,n),o.first?{}:run);LB.feats.phase(3,n,featRun());if(!o.first)S.hp=LB.healFor(S.d.heal,hm,hp);hideCard();hideMenu();hud();
  S.mode='intro';S.cineT0=gt;S.paused=false;$('skip').hidden=!cineSeen('in');
  if(n===3)S.sps=[{nm:'reveil',st:gt,ser:null}]}   /* phase III : l'entrée est le réveil par le chef (48-p3-fx.js) */
function jumpPhase(n){if(S.d.trial||S.mode==='menu'||n>READY)return;LB.pause.hide();enterPhase.call(null,n,{first:true})}
function retryPhase(){const keep=S.learnDone||!!S.learnTh,ph=S.ph||1,part=S.part;S=fresh(S.key,ph);S.learnDone=keep;if(!(ph===3&&part===2))LB.feats.phase(3,ph,featRun());   /* la partie 2 (le cerf) repart sans remettre les coups de la souche à zéro */
  if(ph===3&&part===2){S.part=2;S.wd={crown:1,armR:1};S.bossMax=S.bossHp=S.d.bd.hp3}   /* la partie 2 reprend au cerf : la souche et son bras restent au sol */
  hideCard();hideMenu();hud();beginPlay()}
function setPause(p){if(S.mode!=='play'){if(!p){S.paused=false;LB.pause.hide()}return}S.paused=p;   /* hors combat : reprendre ferme toujours la carte (jamais bloquée sous une cinématique), pauser ne fait rien */
  if(p){up();LB.pause.show()}else LB.pause.hide()}
/* ---------- gestes : un seul bouton (Espace, ↑, toucher). Appui = tap ; tenir puis relâcher = villageois ---------- */
function down(){
  if(S.mode!=='play'||S.paused||S.held)return;
  LB.audio.ensure();$('ward').classList.add('down');
  if(S.tired)return;
  /* comme au C1 et au C2 : un appui n'agit qu'en « prêt » ; pendant l'action ou la récupération il ne fait que passer la lanterne au rouge (LB.hero.press), sans garde, sans tenue, sans bruit */
  if(!LB.hero.press(S.pl,'block',gt))return;
  S.held=true;S.pressT=gt;S.pl.used=false}
function up(){
  $('ward').classList.remove('down');LB.hero.release(S.pl);
  const was=S.held;S.held=false;
  if(S.tired){S.tired=false;return}
  if(was&&S.mode==='play'&&!S.paused)releaseEvent(gt-S.pressT)}
function retryKey(){if(S.mode!=='play'&&S.mode!=='dead')return;LB.pause.hide();S.d.trial?startRun(S.key,true):retryPhase()}   /* Épreuve : « Réessayer » recommence à la phase I */
