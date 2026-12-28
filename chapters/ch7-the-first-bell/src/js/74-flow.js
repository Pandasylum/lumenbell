/* ---------- déroulé : menu, intro, entrée de phase, combat, carte de fin, outro ---------- */
let carte=null;   /* carte en cours, reprise au retour du menu */
const montre=o=>{carte=o;S.mode='card';LB.card.show(o)},ferme=()=>{carte=null;LB.card.hide()},vu=k=>LB.store.get(LB.key(k),'0')==='1';
function vies(){const T=TXT[S.ph];LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(seuils(),S.m?null:LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:T.boss(),head:T.eye(),player:LB.tx(CHAPTER.player)});LB.hud.track(S.ph,{trial:!!S.d.trial});lanternes7()}
/* nouvelle partie : l'intro une fois, puis la phase I */
/* sansIntro : on recommence, avec les mêmes combos dans la montée */function commence(key,sansIntro){if(!sansIntro||!tirage)tire7();S=neuf(key,1);LB.menu.hide();LB.pause.hide();if(sansIntro||S.d.trial||FILM.intro.seen())entre(1,null,sansIntro);else FILM.intro.play(()=>entre(1))}
/* entrée d'une phase : les PV sont soignés par la règle commune ; la scène d'entrée se passe dès la seconde fois. garde : ce que la partie emporte d'une phase à l'autre ; reprise : on recommence, sans carte ni entrée ; part : la partie de la phase III où l'on recommence */
function entre(ph,garde,reprise,part){const avant=S;S=Object.assign(neuf(avant.key,ph,part),{mode:'intro'});
  seul3();if(garde&&ph===2)reste7(avant);
  if(garde){S.hp=LB.healFor(S.d.heal,S.hpMax,avant.hp);S.runT=avant.runT;S.hits=avant.hits;S.perfects=avant.perfects}
  LB.parfait.reset();TF.reset();LB.feats.phase(CHAPTER.n,ph,{dk:S.dk,trial:!!S.d.trial});ferme();LB.menu.hide();LB.pause.hide();vies();LB.scene.joue('p'+ph+'in',carteEntree,S.d.trial);
  if(S.m){if(!tirage)tire7();S.m.prem=!reprise;salle(0);if(!reprise&&filme7())S.m.film={t:0,d:null};if(reprise)combat()}}
function carteEntree(){const T=TXT[S.ph];LB.scene.fin();if(S.m&&S.m.film)finFilm();if(S.d.trial||S.part>1){combat();return}montre({eye:T.eye(),title:T.boss(),desc:T.entree(),go:_('Start','Commencer'),onGo:combat})}
function combat(){LB.scene.coupe();ferme();S.mode='play';S.paused=false;S.suite=gt+TPS.debut;if(S.m){if(S.m.film)finFilm();S.m.air=false}vies()}
function carteDefaite(){const T=TXT[S.ph],ep=S.d.trial,o={defaite:true,eye:_('Defeat','Défaite')+' · '+T.eye(),title:T.boss(),desc:T.mort((S.part||1)-1),go:ep?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:reessaie,onMenu:menu};
  if(!ep&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();reessaie()}}
  montre(o)}
const finie=n=>[_('Phase I cleared','Phase I terminée'),_('Phase II cleared','Phase II terminée'),_('Phase III cleared','Phase III terminée')][n-1];
function cartePhase(){const T=TXT[S.ph],n=S.ph+1;LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,Math.min(3,n))));if(S.ph===3)LB.store.set(LB.key('end'),'1');
  LB.scene.fin();if(S.d.trial){if(n<=3)entre(n,true);else bilan();return}
  montre({eye:finie(S.ph),title:T.boss(),desc:T.fin(),go:_('Continue','Continuer'),onMenu:menu,onGo:()=>n<=3?entre(n,true):S.d.trial?bilan():fin()})}
function fin(){ferme();FILM.outro.play(()=>{S.mode='menu';LB.menu.show(false)})}
/* fin de l'Épreuve : le tableau de la partie et le record, pas d'outro */
function bilan(){const k=LB.key('best-'+S.key),r=+LB.store.get(k,0)||0,mieux=!r||S.runT<r;if(mieux)LB.store.set(k,String(S.runT));LB.menu.update();
  montre({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:CHAPTER.title,desc:'',go:_('Play again','Rejouer'),onGo:()=>commence(S.key,true),onMenu:menu,
    table:[[_('Time','Temps'),duree(S.runT)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),duree(mieux?S.runT:r),true]]})}
function reessaie(){if(S.d.trial)return commence(S.key,true);entre(S.ph,null,true,1);if(!S.m)combat()}   /* après une défaite : toujours la partie 1 */
function menu(){const reprend=S.mode==='play'||!!carte;if(S.mode==='play')S.paused=true;if(!reprend)S.mode='menu';LB.card.hide();LB.pause.hide();LB.menu.show(reprend)}
function pause(p){if(S.mode!=='play')return;S.paused=p;if(p){relache();LB.pause.show()}else LB.pause.hide()}
/* un seul bouton : un appui bloque ; gardé, il lève le dôme quand le prochain coup est un sort à tenir (20-p1-logic.js) */
function appuie(){if(S.mode!=='play'||S.paused)return;LB.audio.ensure();$('ward').classList.add('down');if(S.m)return appuieM();appuieP()}
function relache(){S.bas=0;$('ward').classList.remove('down');LB.hero.release(S.pl);S.held=false;LB.tenir.relache(S.dome,gt)}
