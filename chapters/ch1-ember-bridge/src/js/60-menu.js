/* ---------- navigation entre phases ---------- */
const CARD1={get eye(){return _('Phase I · The Bridge','Phase I · Le pont')},get title(){return _('The last watch.','La dernière veille.')},
  get desc(){return _("The Colossus has reached the bridge. Behind the Watcher, the road to the valleys fades into the night. He will not step back.","Le Colosse a atteint le pont. Derrière le Veilleur, la route des vallées s'enfonce dans la nuit. Il ne reculera pas.")},
  get go(){return _('Start','Commencer')}};
/* le texte d'une phase se lit avant sa scène d'entrée, sur le fond de LB.fondTexte où la suite se prépare ; puis la scène, puis le combat sans coupure. Rien en Épreuve, jamais en « Réessayer » (docs/decisions/2026-12-29-raccords-scenes.md) */
function goPhase(n){
  const va=()=>entrePhase(n);if(RUN.on)return va();
  const L=n===1?CARD1:LORE[n];hideMenu();el.ov.classList.remove('clear');LB.leconBouton(false);paused=true;ensureAudio();
  LB.card.show({plein:true,eye:L.eye,title:L.title,desc:L.desc,go:CARD1.go,prepare:()=>{if(n>1&&LB.prep.pour()!=='p'+n)prepare(n)},onGo:()=>{el.ov.hidden=true;paused=false;va()}});
}
/* la première fois (idée de Kevin, 30 déc. 2026 ; docs/decisions/2026-12-30-premier-lancement.md) : l'intro, dont le dernier plan devient l'entrée du Colosse sans coupure, puis le texte, puis le combat. L'intro est prête depuis la carte des Flèches ;
   le texte se lit après l'entrée : rien à préparer dessous, le combat garde le pont et le Colosse de l'entrée (finEntree1, 08-state.js) */
let texteApres=false;
function premiere(){LB.fondTexte.vers(LB.$('stage'),CINE,()=>{texteApres=true;CINE.play(()=>{SUITE.arme();entrePhase(1)},{place:()=>LB.$('c').getBoundingClientRect(),entre:0,sort:SUITE_T.lien});setTimeout(()=>{if(CINE.playing())hideMenu()},LB.fx.SCR.scene*1000+80)})}   /* le menu reste dessous le temps que le film le couvre */
function texte1(fn){texteApres=false;paused=true;LB.card.show({plein:true,eye:CARD1.eye,title:CARD1.title,desc:CARD1.desc,go:CARD1.go,onGo:()=>{el.ov.hidden=true;paused=false;fn()}})}
function entrePhase(n){
  el.go2.hidden=true;hideMenu();el.ov.classList.remove('clear');LB.leconBouton(false);   /* leçon quittée en cours : le bouton cesse de battre */
  if(n===1){
    R=null;Q=null;setPhaseUI(1);newGame();lastP=-1;lastB=-1;hud();
    el.ov.hidden=true;paused=false;ensureAudio();
    say(_('Phase I.','Phase I.'));
    entre1();
  }else if(n===2){beginP2()}
  else{beginP3()}
}
document.querySelectorAll('#phases button').forEach(b=>b.addEventListener('click',()=>{
  goPhase(+b.dataset.ph);b.blur();
  try{if(!el.ov.hidden)el.go.focus({preventScroll:true})}catch(e){}
}));

/* ---------- input : entrées communes (LB.input, shared/js/28-ui.js) ---------- */
LB.card.setGo(start);
LB.help.mount();   /* aide visuelle : LB.help (lb-help) ; Musique, Bruitages, Aide : roue de réglages du menu (LB.settings) */
const pauseEl=$('pause');
const menuEl=$('menu');
function setPause(on){
  if(on){if(paused||!el.ov.hidden)return;LB.pause.show();paused=LB.pause.visible()}
  else{LB.pause.hide();paused=false;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}
}
LB.pause.bind({onResume:()=>setPause(false),onMenu:()=>{pauseEl.hidden=true;showMenu(false)}});
$('pauseBtn').addEventListener('click',e=>{setPause(true);e.currentTarget.blur()});
/* Épreuve : Réessayer = abandonner la run (compte comme une défaite), avec confirmation pour éviter les faux appuis. */
let abandonT=0,abandonTm=0;
function resetRetryLabel(){abandonT=0;clearTimeout(abandonTm);try{$('retryBtn').textContent=_('Retry','Réessayer')}catch(e){}}
function abandonRun(){
  if(abandonT){resetRetryLabel();restartRun();return}
  abandonT=1;$('retryBtn').textContent=_('Give up?','Abandonner ?');
  say(_('Press Retry again to give up this run and start over from Phase I.','Rappuie sur Réessayer pour abandonner la partie et repartir de la phase I.'));
  abandonTm=setTimeout(resetRetryLabel,3000);
}
/* Réessayer : relance la phase en cours, sans carte ni lore. */
function retryPhase(){
  if(!menuEl.hidden)return;
  if(RUN.on){abandonRun();return}
  LB.scene.coupe();   /* « Réessayer » de la pause ouverte pendant une scène : sans elle, l'interface restait masquée pendant le combat */
  pauseEl.hidden=true;paused=false;el.ov.hidden=true;el.go2.hidden=true;el.ov.classList.remove('clear');
  ensureAudio();
  if(R)beginP3(true);
  else if(Q)beginP2(true);
  else{newGame();G.mode='play';G.boss.wait=1.2;lastP=lastB=-1;hud();say(_('Phase I. New attempt.','Phase I. Nouvel essai.'))}
}
$('retryBtn').addEventListener('click',e=>{e.currentTarget.blur();retryPhase()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
/* Menu commun (LB.menu) : scène du chapitre (page/body.html), braises, boutons de rejeu, plein écran, langues, difficultés,
   Épreuve du feu ; écran de démarrage du hub. Les braises tirent Math.random ici, à la même place qu'avant. */
LB.menu.mount(CHAPTER,{
  onChoix:n=>prepare(n,LB.PREP_T.choix),onDiff:(dk,n)=>{applyDiff(dk);ensureAudio();if(n>1)goPhase(n);else if(RUN.on||CINE.seen())goPhase(1);else premiere()},
  onResume:()=>{hideMenu();try{if(!el.ov.hidden)el.go.focus({preventScroll:true})}catch(e){}},
  onIntro:()=>whenSound('intro','musique-intro',()=>LB.fondTexte.vers(LB.$('stage'),CINE,()=>CINE.play(()=>{})),SCENE_WAIT),onOutro:()=>whenSound('outro','musique-outro',()=>LB.fondTexte.vers(LB.$('stage'),OUTRO,()=>OUTRO.play(()=>{})),SCENE_WAIT),onLang:()=>applyLang()});
cv.width=W*dpr;   /* remesuré ici : la mise en page paysage vient d'être posée, et LB.ailes élargit l'image à l'arène ; sinon elle reste étirée jusqu'au premier resize */
function showMenu(fromGame){
  el.table.hidden=true;paused=true;pauseEl.hidden=true;if(!fromGame)LB.scene.coupe();LB.menu.show(fromGame);
}
function toMenu(){LB.card.hide();showMenu(false)}   /* bouton « Menu » des cartes de défaite et de fin (LB.card, onMenu) */
function hideMenu(){paused=false;menuEl.hidden=true;pauseEl.hidden=true}
/* Épreuve du feu : Normal jouable, Difficile en attente de la phase III Difficile. */
const BASET=Object.assign({},T);
function restartRun(){
  RUN.n++;RUN.t=0;RUN.pt=[0,0,0];RUN.st={};resetRetryLabel();
  RUN.cur=RUN.max;pauseEl.hidden=true;paused=false;el.ov.hidden=true;
  goPhase(1);
}
function applyDiff(name){
  const d=DIFFS[name]||DIFFS.normal;
  DIFF=LB.diff.use(d);RUN.on=!!d.trial;RUN.max=d.hp;RUN.cur=d.hp;RUN.n=1;RUN.t=0;RUN.pt=[0,0,0];RUN.st={};RUN.name=name;resetRetryLabel();try{$('retryBtn').disabled=false}catch(e){}Object.assign(T,BASET,d.t||{});
  LB.hud.track(R?3:Q?2:1,{trial:!!d.trial});   /* Épreuve : frise masquée, phases fermées */
  lastP=lastB=-1;
  LB.help.use(d,name);tries=[0,0,0,0];cntS=null;   /* aide mémorisée (lb-help), décochée et désactivée en Épreuve ; défaites remises à zéro */
}
$('menuBtn').addEventListener('click',e=>{showMenu(true);e.currentTarget.blur()});
/* Espace, flèche haut, W, Z, toucher : action ; relâchement ; P / Échap : pause ; R : réessayer (arène seule, sans carte) ;
   Entrée / Espace : carte, pause, menu (Normal) ; écran de démarrage : seul son bouton */
LB.input.bind({press,release:()=>{const S=R||Q||G;if(S&&S.pl)LB.hero.release(S.pl)},
  pause:()=>setPause(pauseEl.hidden),retry:()=>{if(el.ov.hidden&&!LB.scene.enCours)retryPhase()},
  skip:e=>{if(!menuEl.hidden||paused||!el.ov.hidden)return false;return LB.scene.touche(e)}});   /* scènes de phase déjà vues (LB.scene) */



