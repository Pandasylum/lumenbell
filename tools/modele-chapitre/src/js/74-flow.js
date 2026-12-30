/* ---------- déroulé : menu, intro, entrée de phase, combat, carte de fin, outro ---------- */
let carte=null;   /* carte en cours, reprise au retour du menu */
const montre=o=>{carte=o;S.mode='card';LB.card.show(o)},ferme=()=>{carte=null;LB.card.hide()},vu=k=>LB.store.get(LB.key(k),'0')==='1';
function vies(){const T=TXT[S.ph];LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(seuils(),LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:T.boss(),head:T.eye(),player:LB.tx(CHAPTER.player)});LB.hud.track(S.ph,{trial:!!S.d.trial})}
/* nouvelle partie : l'intro une fois, puis la phase I */
function commence(key,sansIntro){if(!sansIntro&&!DIFFS[key].trial&&!FILM.intro.seen())return LB.fondTexte.vers($('stage'),FILM.intro,()=>premiere(key));premiere(key,sansIntro)}   /* première fois : l'intro est prête depuis la carte des Flèches ; sinon le fond à la lanterne l'attend (LB.fondTexte.vers) */
function premiere(key,sansIntro){S=neuf(key,1);LB.menu.hide();LB.pause.hide();if(sansIntro||S.d.trial)entre(1);else if(FILM.intro.seen())annonce(1);else FILM.intro.play(()=>annonce(1))}
/* le texte d'une phase se lit avant sa scène d'entrée, sur le fond de LB.fondTexte où la suite se prépare ; puis la scène, puis le combat sans coupure. Rien en Épreuve, jamais en « Réessayer » (docs/decisions/2026-12-29-raccords-scenes.md) */
function annonce(ph,garde){const va=()=>entre(ph,garde);if(S.d.trial)return va();S.paused=true;LB.fondTexte.annonce(montre,TXT[ph],{prepare:()=>dabord(ph),onGo:va})}
/* un état neuf, dessiné à blanc : ses calques sont cuits quand le texte s'en va, et rien de la partie ne bouge */
const blanc=(ph,f)=>()=>{const s=S;S=neuf(s.key,ph);try{f()}finally{S=s}};
/* ce qui se prépare sous le texte : le combat d'abord (la scène peut se passer tout de suite), puis l'entrée */
function dabord(ph){LB.prep.lance('p'+ph,['play','intro'].map(m=>blanc(ph,()=>{S.mode=m;LB.prep.sans(cx,()=>peint(cx,gt))})))}
/* entrée d'une phase : les PV sont soignés par la règle commune ; la scène d'entrée se passe dès la seconde fois. garde : ce que la partie emporte d'une phase à l'autre */
function entre(ph,garde){const avant=S;S=Object.assign(neuf(avant.key,ph),{mode:'intro'});
  if(garde){S.hp=LB.healFor(S.d.heal,S.hpMax,avant.hp);S.runT=avant.runT;S.hits=avant.hits;S.perfects=avant.perfects}
  LB.parfait.reset();TF.reset();LB.feats.phase(CHAPTER.n,ph,{dk:S.dk,trial:!!S.d.trial});ferme();LB.menu.hide();LB.pause.hide();vies();LB.scene.joue('p'+ph+'in',carteEntree,S.d.trial)}
function carteEntree(){LB.scene.fin();combat()}
function combat(){LB.scene.coupe();ferme();S.mode='play';S.paused=false;S.suite=gt+TPS.debut;vies()}
function carteDefaite(){const T=TXT[S.ph],ep=S.d.trial,o={defaite:true,eye:_('Defeat','Défaite')+' · '+T.eye(),title:T.boss(),desc:T.mort(),go:ep?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:reessaie,onMenu:menu};
  if(!ep&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();reessaie()}}
  montre(o)}
const finie=n=>[_('Phase I cleared','Phase I terminée'),_('Phase II cleared','Phase II terminée'),_('Phase III cleared','Phase III terminée')][n-1];
function cartePhase(){const T=TXT[S.ph],n=S.ph+1;LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,Math.min(3,n))));if(S.ph===3)LB.store.set(LB.key('end'),'1');
  LB.scene.fin();if(S.d.trial){if(n<=3)entre(n,true);else bilan();return}
  if(n>3)FILM.outro.prepare();
  montre({eye:finie(S.ph),title:T.boss(),desc:T.fin(),go:_('Continue','Continuer'),onMenu:menu,onGo:()=>n<=3?annonce(n,true):S.d.trial?bilan():fin()})}
function fin(){const va=()=>{ferme();FILM.outro.play(()=>{S.mode='menu';LB.menu.show(false)})};LB.fondTexte.vers($('stage'),FILM.outro,va)}   /* si la carte est passée avant que tout soit prêt, le fond à la lanterne prend la suite ; le film se prépare sous la carte de fin (cartePhase) : elle reste jusqu'à sa première image */
/* fin de l'Épreuve : le tableau de la partie et le record, pas d'outro */
function bilan(){const k=LB.key('best-'+S.key),r=+LB.store.get(k,0)||0,mieux=!r||S.runT<r;if(mieux)LB.store.set(k,String(S.runT));LB.menu.update();
  montre({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:CHAPTER.title,desc:'',go:_('Play again','Rejouer'),onGo:()=>commence(S.key,true),onMenu:menu,
    table:[[_('Time','Temps'),duree(S.runT)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),duree(mieux?S.runT:r),true]]})}
function reessaie(){if(S.d.trial)return commence(S.key,true);entre(S.ph);combat()}
function menu(){const reprend=S.mode==='play'||!!carte;if(S.mode==='play')S.paused=true;if(!reprend)S.mode='menu';LB.card.hide();LB.pause.hide();LB.menu.show(reprend)}
function pause(p){if(S.mode!=='play')return;S.paused=p;if(p){relache();LB.pause.show()}else LB.pause.hide()}
/* un seul bouton : un appui bloque ; gardé, il lève le dôme quand le prochain coup est un sort à tenir (20-p1-logic.js) */
function appuie(){if(S.mode!=='play'||S.paused)return;LB.audio.ensure();$('ward').classList.add('down');if(!LB.tenir.tard(S.dome,tenus(),gt)&&LB.hero.press(S.pl,'block',gt)){S.held=true;S.pressT=gt}}
function relache(){$('ward').classList.remove('down');LB.hero.release(S.pl);S.held=false;LB.tenir.relache(S.dome,gt)}
