/* ---------- flux de la phase I : carte d'entrée, combat, fin, défaite ---------- */
/* Textes d'écran (validés par Kevin le 7 déc., récit seul, aucune aide de jeu ; titres « Les Égarés » / « The Lost » à confirmer par le projet Lore). */
const PH1={eye:()=>_('Phase I','Phase I'),boss:()=>_('The Lost','Les Égarés'),
  desc:()=>_('The village still leaves wreaths at the foot of the tree. The bell has fallen silent.',"Le village laisse encore des gerbes au pied de l'arbre. La cloche s'est tue."),
  end:()=>_('Where the silence of the lost is heard, a sound echoes far away.','Là où le silence des égarés se fait entendre, un bruit au loin résonne.'),
  dead:()=>_("The forest smothers the Watcher's last sounds.",'La forêt étouffe les derniers sons du Veilleur.')};
function fresh(dk){const d=LB.diff.use(DIFFS[dk]);
  return Object.assign({dk,d,mode:'card',paused:false,hp:d.hp,hpMax:d.hp,bossHp:d.bd.hp,bossMax:d.bd.hp,pl:LB.hero.create(),held:false,tired:false,pressT:-9,
    hurtT:-9,shake:0,flashHit:0,rgE:0,perfects:0,th:[],ser:null,cnt:null,roar:null,nextAt:0,fall:[-9,-9,-9,-9,-9,-9,-9,-9,-9],ga:1,arr:[1e9,1e9,1e9,-99,-99,-99,1e9,1e9,1e9],learnN:0,cfx:null,sid:0,rc:0,di:{},g0:0,
    cortN:0,learnDone:false,learnTh:null,burn:null,last:null,cleared:false,deadShown:false,deadT:0,koT:0},LB.rageState.fresh())}
function hud(){
  LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(LB.rageHp(S.d.bd,1),LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:PH1.boss(),head:PH1.eye(),ward:_('Block','Bloquer'),player:LB.tx(CHAPTER.player)});
  LB.hud.track(1,{unl:unlocked()})}
let lastCard=null;
function showCard(o){lastCard=o;LB.card.show(o)}
function hideCard(){LB.card.hide();lastCard=null}
function showMenu(){
  const wasPlay=S.mode==='play';if(wasPlay)S.paused=true;
  if(S.mode==='ko'||S.mode==='dead'||S.mode==='won'){S.mode='menu';lastCard=null}
  hideCard2();LB.pause.hide();LB.menu.show(wasPlay||(S.mode==='card'&&!!lastCard))}
function hideCard2(){LB.card.hide()}
function hideMenu(){LB.menu.hide()}
/* cinématiques d'entrée et de fin (40-draw.js) : obligatoires la première fois, « Passer » ensuite (comme au C2) ; drapeau lb-ch3-cine-p1<in|out> */
const cineKey=k=>LB.key('cine-p1'+k),cineSeen=k=>LB.store.get(cineKey(k),'0')==='1';
/* intro du chapitre (66-cine.js) : jouée une fois (drapeau lb-ch3-intro, écrit à la fin ou au passage), puis seulement par ▶ Intro ; ensuite l'entrée de la phase I */
function startRun(dk){S=fresh(dk);hideMenu();hud();const go=()=>{S.mode='intro';S.cineT0=gt;S.paused=false;$('skip').hidden=!cineSeen('in')};if(INTRO3.seen())go();else{S.mode='card';INTRO3.play(go)}}
function endIntro(){if(S.mode!=='intro')return;LB.store.set(cineKey('in'),'1');$('skip').hidden=true;introCard()}
function endKo(){LB.store.set(cineKey('out'),'1');LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,2)));$('skip').hidden=true;clearedCard()}
function skipCine(){if(S.mode==='intro')endIntro();else if(S.mode==='ko'&&!S.cleared){S.cleared=true;endKo()}}
function introCard(){S.mode='card';showCard({eye:PH1.eye(),title:PH1.boss(),desc:PH1.desc(),go:_('Start','Commencer'),onGo:beginPlay})}
function beginPlay(){hideCard();S.mode='play';S.paused=false;S.g0=gt;S.nextAt=gt+1.2;try{$('ward').focus({preventScroll:true})}catch(e){};hud()}
function die(){$('skip').hidden=true;S.mode='dead';S.deadT=gt;S.held=false;$('ward').classList.remove('down')}
function deathCard(){const o={eye:_('Defeat · Phase I','Défaite · Phase I'),title:PH1.boss(),desc:PH1.dead(),go:_('Retry phase','Réessayer la phase'),onGo:retryPhase,onMenu:showMenu};
  if(LB.help.defeat(S.dk==='easy')){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();retryPhase()}}   /* comme au C1 et au C2 : à la 3e défaite en Facile, proposer l'aide visuelle */
  showCard(o)}
function clearedCard(){showCard({eye:_('Phase I cleared','Phase I terminée'),title:PH1.boss(),desc:PH1.end(),go:_('Menu','Menu'),onGo:showMenu})}
function retryPhase(){const keep=S.learnDone||!!S.learnTh;S=fresh(S.dk);S.learnDone=keep;hideCard();hideMenu();hud();beginPlay()}
function setPause(p){if(S.mode!=='play')return;S.paused=p;if(p){up();LB.pause.show()}else LB.pause.hide()}
/* ---------- gestes : un seul bouton (Espace, ↑, toucher). Appui = tap ; tenir puis relâcher = villageois ---------- */
function down(){
  if(S.mode!=='play'||S.paused||S.held)return;
  LB.audio.ensure();$('ward').classList.add('down');
  if(S.tired)return;
  S.held=true;S.pressT=gt;
  if(LB.hero.press(S.pl,'block',gt))S.pl.used=false}
function up(){
  $('ward').classList.remove('down');LB.hero.release(S.pl);
  const was=S.held;S.held=false;
  if(S.tired){S.tired=false;return}
  if(was&&S.mode==='play'&&!S.paused)releaseEvent(gt-S.pressT)}
function retryKey(){if(S.mode!=='play'&&S.mode!=='dead')return;LB.pause.hide();retryPhase()}
