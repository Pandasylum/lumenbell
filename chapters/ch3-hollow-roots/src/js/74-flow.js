/* ---------- flux de la phase I : carte d'entrée, combat, fin, défaite ---------- */
/* Textes d'écran (validés par Kevin le 7 déc., récit seul, aucune aide de jeu ; titres « Les Égarés » / « The Lost » à confirmer par le projet Lore). */
const PH1={eye:()=>_('Phase I','Phase I'),boss:()=>_('The Lost','Les Égarés'),
  desc:()=>_("Every year, the villagers leave wreaths at the foot of the tower. They hope it will keep bringing them good luck. But the bell no longer rings. The people who went into the forest have not come back.","Chaque année, les villageois déposent des gerbes au pied de la tour. Ils espèrent qu'elle continuera de leur porter chance. Mais la cloche ne sonne plus. Ceux qui sont entrés dans la forêt ne sont pas revenus."),
  end:()=>_("The lost ones can no longer hear anything. Not even their own names. Somewhere in the distance, a sound echoes.","Les égarés n'entendent plus rien. Pas même leur nom. Au loin, un bruit résonne."),
  dead:()=>_("In this forest, no sound carries far. The Watcher's last sounds fade among the trees, as the sounds of the lost ones did before him.","Dans cette forêt, aucun son ne porte bien loin. Les derniers sons du Veilleur se perdent parmi les arbres, comme ceux des égarés avant lui.")};
/* Phase II · La Ramure : titres provisoires (à confirmer par le projet Lore, comme « The Boughs » de la liste à signaler) ; textes de cartes validés par Kevin le 8 déc. */
const PH2={eye:()=>_('Phase II','Phase II'),boss:()=>_('The Boughs','La Ramure'),
  desc:()=>_("The village chief steps out of the shadow of the trees, staff in hand. One by one, the lost ones crowd around him, as if he were the last thing they knew.","Le chef du village sort de l'ombre des arbres, son bâton à la main. Un à un, les égarés se pressent autour de lui, comme autour d'un dernier repère."),
  end:()=>_("Under the Watcher's feet, the roots begin to move. The chief has fallen, and a dull sound echoes from deep below.","Sous les pieds du Veilleur, les racines bougent. Après la chute du chef, un bruit sourd résonne sous les profondeurs."),
  dead:()=>_("The Boughs close around the Watcher. They keep his last sound, as they keep the last sound of all the lost ones.","La Ramure se referme sur le Veilleur. Elle garde son dernier son, comme elle garde celui de chaque égaré.")};
/* Phase III · Le Bois-Sourd : titres provisoires (à confirmer par le projet Lore, liste « à signaler » : Bois-Sourd / Deafwood) ; textes de cartes validés par Kevin le 8 déc. */
const PH3={eye:()=>_('Phase III','Phase III'),boss:()=>_('The Deafwood','Le Bois-Sourd'),
  desc:()=>_("At the foot of the tower, the chief struck the ground with his staff. Where the forest can no longer hear anything, the stump rises. It was keeping watch here long before there was a village.","Le chef a frappé le sol de son bâton, au pied de la tour. Là où la forêt n'entend plus rien, la souche se dresse. Elle veillait ici bien avant le village."),
  end:()=>_("The stag kneels. An unlit lantern falls from its wooden heart and rolls to the foot of the tower.","Le cerf s'agenouille. Une lanterne éteinte tombe de son cœur de bois et roule jusqu'au pied de la tour."),
  dead:()=>_("The Deafwood keeps the Watcher's last sound. High above, the bell stays silent.","Le Bois-Sourd garde le dernier son du Veilleur. Là-haut, la cloche reste muette.")};
const PHT={1:PH1,2:PH2,3:PH3};
const PHN=()=>PHT[S.ph||1];
function fresh(key,ph){const dk=BASE[key]||key,d=LB.diff.use(DIFFS[key]);
  if(ph===3)D3.build();   /* sprites du boss pré-rendus une fois, à l'entrée de la phase III */
  return Object.assign({ph:ph||1,dk,key,d,mode:'card',paused:false,hp:d.hp,hpMax:d.hp,bossHp:ph===3?d.bd.hp3:d.bd.hp,bossMax:ph===3?d.bd.hp3:d.bd.hp,part:1,wd:{},sps:[],pl:LB.hero.create(),held:false,tired:false,pressT:-9,
    hurtT:-9,shake:0,flashHit:0,rgE:0,perfects:0,th:[],ser:null,cnt:null,roar:null,nextAt:0,fall:[-9,-9,-9,-9,-9,-9,-9,-9,-9],ga:1,arr:[1e9,1e9,1e9,-99,-99,-99,1e9,1e9,1e9],runT:0,hits:0,cfx:null,sid:0,rc:0,di:{},g0:0,
    cortN:0,brk:{},crush:null,choc:null,amb:false,learnTh:null,burn:null,last:null,cleared:false,deadShown:false,deadT:0,koT:0},LB.rageState.fresh())}
function hud(){
  LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(LB.rageHp(S.d.bd,S.ph===3?3:1),LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:PHN().boss(),head:PHN().eye(),player:LB.tx(CHAPTER.player)});
  LB.hud.track(S.ph||1,{trial:!!S.d.trial})}   /* Épreuve : frise masquée, phases fermées (comme au C1 et au C2) */
/* hauts faits (shared/js/31-feats.js) : difficulté de base et Épreuve de l'essai, passées à LB.feats.phase au départ de chaque phase */
const featRun=()=>({dk:S.dk,trial:!!S.d.trial});
let lastCard=null;
function showCard(o){lastCard=o;LB.card.show(o)}
function hideCard(){LB.card.hide();lastCard=null}
function showMenu(){
  const wasPlay=S.mode==='play';if(wasPlay)S.paused=true;
  if(S.mode==='ko'||S.mode==='dead'||S.mode==='won'){S.mode='menu';lastCard=null}
  hideCard2();LB.pause.hide();if(S.mode==='menu')LB.scene.coupe();LB.menu.show(wasPlay||(S.mode==='card'&&!!lastCard))}
function hideCard2(){LB.card.hide()}
function hideMenu(){LB.menu.hide()}
/* scènes d'entrée et de fin (28-p1-render.js) : la règle de la série (LB.scene, shared/js/25-scene.js) */
const scene3=(k,passe)=>LB.scene.joue('p'+(S.ph||1)+k,passe,S.d.trial);
function entree3(){S.mode='intro';S.cineT0=gt;S.paused=false;if(!scene3('in',endIntro))endIntro()}
function fin3(){S.cleared=true;endKo()}
/* intro du chapitre (80-cine.js) : jouée une fois (drapeau lb-ch3-intro, écrit à la fin ou au passage), puis seulement par ▶ Intro ; ensuite l'entrée de la phase I */
function startRun(key,noIntro){if(!noIntro&&!DIFFS[key].trial&&!INTRO3.seen())return LB.fondTexte.vers($('stage'),INTRO3,()=>lance3(key));lance3(key,noIntro)}   /* première fois : l'intro est prête depuis la carte des Flèches ; sinon le fond à la lanterne l'attend (LB.fondTexte.vers) */
function lance3(key,noIntro){LB.pause.hide();S=fresh(key);LB.feats.phase(3,1,featRun());hideMenu();hud();if(noIntro||S.d.trial)entree3();else if(INTRO3.seen())annonce(1,entree3);else{S.mode='card';INTRO3.play(()=>annonce(1,entree3))}}
function endIntro(){if(S.mode!=='intro')return;LB.scene.fin();beginPlay()}
function endKo(){if(S.ph===3)LB.store.set(LB.key('end'),'1');   /* vraie fin vue : ouvre ▶ Outro */
  LB.scene.fin();LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,(S.ph||1)+1)));clearedCard()}
/* le texte d'une phase se lit avant sa scène d'entrée, sur le fond de LB.fondTexte où la suite se prépare ; puis la scène, puis le combat sans coupure. Rien en Épreuve, jamais en « Réessayer » (docs/decisions/2026-12-29-raccords-scenes.md) */
function annonce(n,suite){if(S.d.trial)return suite();const P=PHT[n];LB.pause.hide();hideMenu();S.mode='card';S.paused=true;showCard({plein:true,eye:P.eye(),title:P.boss(),desc:P.desc(),go:_('Start','Commencer'),prepare:()=>phaseQuiVient(n,LB.PREP_T.ms,true),onGo:()=>{hideCard();suite()}})}
function beginPlay(){hideCard();if(S.ph===3)S.sps=[];S.mode='play';S.paused=false;S.g0=gt;S.nextAt=gt+1.2;try{$('ward').focus({preventScroll:true})}catch(e){};hud()}
function die(){LB.feats.lost(3,S.ph||1,{bossHp:S.bossHp});LB.scene.coupe();S.mode='dead';S.deadT=gt;S.held=false;$('ward').classList.remove('down')}
function deathCard(){const tr=S.d.trial,o={defaite:true,eye:S.ph===3?_('Defeat · Phase III','Défaite · Phase III'):S.ph===2?_('Defeat · Phase II','Défaite · Phase II'):_('Defeat · Phase I','Défaite · Phase I'),title:PHN().boss(),desc:PHN().dead()+(tr?' '+_('A single death sends you back to Phase I.','Une seule mort te renvoie à la phase I.'):''),
    go:tr?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:()=>tr?startRun(S.key,true):retryPhase(),onMenu:showMenu};
  if(!tr&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();retryPhase()}}   /* comme au C1 et au C2 : à chaque défaite sans aide (Facile, Normal), proposer l'aide visuelle */
  showCard(o)}
/* fin de phase : la I mène à la II (comme au C2, « Continuer ») tant que la II est ouverte ; sinon retour au menu */
/* la phase qui vient se prépare pendant la carte (LB.prep). II : sa première image dessinée à blanc (décor, égarés, chef), loin dans le temps pour que rien de vivant ne s'en souvienne ;
   III : son décor (branche cassée comprise) et le boss ; I : son décor, préparé au menu (96-loop.js) */
const PRET_II=[0,6,6.6,6.9,7.1,7.2,8.4,8.5,9.5,10.3,11.1];   /* s de l'entrée de la phase II où quelque chose se cuit : la caméra change d'échelle (tests/froid.js, DETAIL=1) */
function phaseQuiVient(n,ms,texte){const c=ctxMain,blanc=f=>()=>LB.prep.sans(c,f),t=gt-1e4,
    lieu=e=>blanc(()=>LIEU.dans(e,()=>{c.setTransform(c.canvas.width/W,0,0,c.canvas.width/W,0,0);decor(c,W,H,t,{ph:n,noCortege:true,noSonneur:true,branch:n===3?()=>{}:null})}));   /* le décor dans l'état où la phase le trouve (12-lieu.js) */
  const entree=N=>u=>blanc(()=>{const s=S,x=X;S=N;N.cineT0=t-u;try{EG.amorce(1e9,()=>drawScene(c,t))}finally{S=s;X=x;HZ=0}});   /* un instant de la scène d'entrée */
  if(n===2){const N=Object.assign(fresh(S.key,2),{mode:'intro',cineT0:t});LB.prep.lance('p2',[...(texte?PRET_II:[0]).map(entree(N)),lieu({marq:1,g:LIEU_T.bande,arbre:S.dk==='hard'}),()=>GC3.cuire(2)],ms)}
  else if(n===1)LB.prep.lance('p1',[blanc(()=>{const s=S,x=X;S=Object.assign({},s,{ph:1});X=c;try{c.setTransform(c.canvas.width/W,0,0,c.canvas.width/W,0,0);decor(c,W,H,t,{})}finally{S=s;X=x}}),...(texte?[egaresPrets]:[])],ms||LB.PREP_T.menu);
  else LB.prep.lance('p3',[lieu({deg:1,marq:2,g:1,ar:S.dk==='hard'?6:0,arbre:S.dk==='hard'}),D3.prepare,...(texte?[entree(Object.assign(fresh(S.key,3),{mode:'intro',cineT0:t}))(0)]:[])],ms)}
function clearedCard(){const ph=S.ph||1,next=ph+1<=READY;if(next)phaseQuiVient(ph+1);
  if(S.d.trial){if(next)enterPhase(ph+1);else victory();return}
  showCard(Object.assign({eye:ph===3?_('Phase III cleared','Phase III terminée'):ph===2?_('Phase II cleared','Phase II terminée'):_('Phase I cleared','Phase I terminée'),title:PHN().boss(),desc:PHN().end()},
    next?{go:_('Continue','Continuer'),onGo:()=>annonce(ph+1,()=>enterPhase(ph+1)),onMenu:showMenu}
    :ph===3?{go:_('Continue','Continuer'),onGo:S.d.trial?victory:playOutro,onMenu:showMenu}:{go:_('Menu','Menu'),onGo:showMenu}))}
/* fin de l'Épreuve (comme au C2) : pas d'outro, le tableau de la run (temps, coups reçus, parfaits) et le record ; le menu garde « ▶ Outro » (lb-ch3-end écrite à la chute du cerf) */
function victory(){LB.menu.update();
  const t=S.runT,key=LB.key('best-'+S.key),rec=+LB.store.get(key,0)||0,isRec=!rec||t<rec;if(isRec)LB.store.set(key,String(t));
  showCard({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:_('Chapter III · Hollow Roots','Chapitre III · Hollow Roots'),
    table:[[_('Time','Temps'),fmt(t)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),fmt(isRec?t:rec),true]],
    desc:isRec?_('New record. ','Nouveau record. '):'',go:_('Play again','Rejouer'),onGo:()=>startRun(S.key,true),onMenu:showMenu});
  lastCard=null}   /* la carte n'est pas reprise depuis le menu (pas de « Reprendre ») */
/* fin de la phase III : l'outro du chapitre (80-cine.js), puis le menu */
function playOutro(){hideCard();S.mode='depart';LB.mem.enter('outro');LB.fondTexte.film($('stage'),OUTRO3,()=>{S.mode='card';OUTRO3.play(()=>{S.mode='menu';lastCard=null;LB.menu.show(false)})})}   /* depart (96-loop.js) : le combat est rendu, le film se prépare derrière le fond à la lanterne */
/* entrée dans une phase : PV du Veilleur soignés selon la règle commune (LB.healFor), cinématique d'entrée obligatoire la première fois */
function enterPhase(n,o){o=o||{};LB.parfait.reset();LB.pause.hide();const key=S.key,hp=S.hp,hm=S.hpMax,run={runT:S.runT,hits:S.hits,perfects:S.perfects};S=Object.assign(fresh(key,n),o.first?{}:run);LB.feats.phase(3,n,featRun());if(!o.first)S.hp=LB.healFor(S.d.heal,hm,hp);hideCard();hideMenu();hud();
  if(n===3)S.sps=[{nm:'reveil',st:gt,ser:null}];
  entree3()}   /* phase III : l'entrée est le réveil par le chef (48-p3-fx.js) */
function jumpPhase(n){if(S.d.trial||S.mode==='menu'||n>READY)return;annonce(n,()=>enterPhase(n,{first:true}))}
function retryPhase(){const ph=S.ph||1;S=fresh(S.key,ph);LB.feats.phase(3,ph,featRun());   /* après une défaite : la phase depuis sa première partie */
  hideCard();hideMenu();hud();beginPlay()}
function setPause(p){if(S.mode!=='play'){if(!p){S.paused=false;LB.pause.hide()}return}S.paused=p;   /* hors combat : reprendre ferme toujours la carte (jamais bloquée sous une cinématique), pauser ne fait rien */
  if(p){up();LB.pause.show()}else LB.pause.hide()}
/* ---------- gestes : un seul bouton (Espace, ↑, toucher). Appui = tap ; tenir puis relâcher = villageois ---------- */
function down(){
  if(S.mode!=='play'||S.paused||S.held)return;
  LB.audio.ensure();$('ward').classList.add('down');
  if(S.tired)return;
  /* comme au C1 et au C2 : un appui n'agit qu'en « prêt » ; pendant l'action ou la récupération il ne fait que passer la lanterne au rouge (LB.hero.press), sans garde, sans tenue, sans bruit */
  if(tardC3()||!LB.hero.press(S.pl,'block',gt))return;
  S.held=true;S.pressT=gt;S.pl.used=false}
function up(){
  $('ward').classList.remove('down');if(!S.pl)return;   /* avant le premier combat : rien à relâcher */
  LB.hero.release(S.pl);
  const was=S.held;S.held=false;
  if(S.tired){S.tired=false;return}
  if(was&&S.mode==='play'&&!S.paused)releaseEvent(gt-S.pressT)}
function retryKey(){if(S.mode!=='play'&&S.mode!=='dead')return;LB.pause.hide();S.d.trial?startRun(S.key,true):retryPhase()}   /* Épreuve : « Réessayer » recommence à la phase I */
