/* ---------- déroulé : menu, intro, entrée de phase, combat, carte de fin, outro ---------- */
let carte=null;   /* carte en cours, reprise au retour du menu */
const montre=o=>{carte=o;S.mode='card';LB.card.show(o)},ferme=()=>{carte=null;LB.card.hide()},vu=k=>LB.store.get(LB.key(k),'0')==='1';
/* le nom de la partie n (0, 1, 2) ; une partie sans nom à elle garde celui de la phase */const nomBoss=(n=S.part)=>{const T=TXT[S.ph];return(n&&T['boss'+(n+1)]||T.boss)()};
function vies(){const T=TXT[S.ph];LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(seuils(),!S.f||S.f.T.fin?LB.BOSS_RULES.finalHp:null));
  LB.hud.set({boss:nomBoss(),head:T.eye(),player:LB.tx(CHAPTER.player)});LB.hud.track(S.ph,{trial:!!S.d.trial})}
/* nouvelle partie : l'intro une fois, puis la phase I */
function commence(key,sansIntro){S=neuf(key,1);LB.menu.hide();LB.pause.hide();if(sansIntro||S.d.trial||FILM.intro.seen())entre(1);else FILM.intro.play(()=>entre(1))}
/* entrée d'une phase : les PV sont soignés par la règle commune ; la scène d'entrée se passe dès la seconde fois. garde : ce que la partie emporte d'une phase à l'autre ; part : la partie de départ (tests) ; après une défaite, toujours la première */
function entre(ph,garde,part){const avant=S;S=Object.assign(neuf(avant.key,ph),{mode:'intro'});
  if(garde){S.hp=LB.healFor(S.d.heal,S.hpMax,avant.hp);S.runT=avant.runT;S.hits=avant.hits;S.perfects=avant.perfects}
  LB.leconBouton(false);LB.parfait.reset();TF.reset();if(part)partie(part);else LB.feats.phase(CHAPTER.n,ph,{dk:S.dk,trial:!!S.d.trial});ferme();LB.menu.hide();LB.pause.hide();vies();LB.scene.joue('p'+ph+'in',carteEntree,S.d.trial);if(S.f)lanceScene('entree')}
function carteEntree(){const T=TXT[S.ph];LB.scene.fin();finScene();if(S.d.trial){combat();return}montre({eye:T.eye(),title:T.boss(),desc:T.entree(),go:_('Start','Commencer'),onGo:combat})}
function combat(){if(S.f&&S.sc)photo();LB.scene.coupe();ferme();S.mode='play';S.sc=null;S.paused=false;S.suite=gt+TPS.debut;if(S.f){PLANS.rend(S.ph);plan('repos',0)}vies()}
function carteDefaite(){const T=TXT[S.ph],ep=S.d.trial,o={defaite:true,eye:_('Defeat','Défaite')+' · '+T.eye(),title:nomBoss(),desc:T.mort(),go:ep?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:reessaie,onMenu:menu};
  if(!ep&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();reessaie()}}
  montre(o)}
const finie=n=>[_('Phase I cleared','Phase I terminée'),_('Phase II cleared','Phase II terminée'),_('Phase III cleared','Phase III terminée')][n-1];
function cartePhase(){const T=TXT[S.ph],n=S.ph+1;LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,Math.min(3,n))));if(S.ph===3)LB.store.set(LB.key('end'),'1');
  LB.scene.fin();finScene();if(S.d.trial){if(n<=3)entre(n,true);else bilan();return}
  montre({eye:finie(S.ph),title:nomBoss(),desc:T.fin(),go:_('Continue','Continuer'),onMenu:menu,onGo:()=>n<=3?entre(n,true):S.d.trial?bilan():fin()})}
function fin(){ferme();FILM.outro.play(()=>{S.mode='menu';LB.menu.show(false)})}
/* fin de l'Épreuve : le tableau de la partie et le record, pas d'outro */
function bilan(){const k=LB.key('best-'+S.key),r=+LB.store.get(k,0)||0,mieux=!r||S.runT<r;if(mieux)LB.store.set(k,String(S.runT));LB.menu.update();
  montre({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:CHAPTER.title,desc:'',go:_('Play again','Rejouer'),onGo:()=>commence(S.key,true),onMenu:menu,
    table:[[_('Time','Temps'),duree(S.runT)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),duree(mieux?S.runT:r),true]]})}
function relance(part){entre(S.ph,null,part);combat()}
function reessaie(){if(S.d.trial)return commence(S.key,true);relance()}   /* après une défaite : toujours la partie 1 */
function menu(){const reprend=S.mode==='play'||!!carte;if(S.mode==='play')S.paused=true;if(!reprend)S.mode='menu';LB.card.hide();LB.pause.hide();LB.menu.show(reprend)}
function pause(p){if(S.mode!=='play')return;S.paused=p;if(p){relache();LB.pause.show()}else LB.pause.hide()}
/* un seul bouton : un appui bloque ; gardé, il lève le dôme quand le prochain coup est un sort à tenir (20-p1-logic.js) */
function appuie(){if(S.mode!=='play'||S.paused)return;LB.audio.ensure();$('ward').classList.add('down');appuieC()}
const tenueQuiVient=()=>{const F=S.f,g=S.mode==='play'&&!S.paused&&F&&F.p&&F.p.id!=='repos'&&!F.k&&suivant();return!!g&&g.k==='tenir'};   /* réglage « tenir en deux appuis » */
function relache(){S.bas=0;$('ward').classList.remove('down');LB.hero.release(S.pl);S.held=false;LB.tenir.relache(S.dome,gt)}
