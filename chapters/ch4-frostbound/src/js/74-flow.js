/* ---------- déroulé : menu, intro, entrée de phase, combat, carte de fin, outro ---------- */
let carte=null;   /* carte en cours, reprise au retour du menu */
const montre=o=>{carte=o;S.mode='card';LB.card.show(o)},ferme=()=>{carte=null;LB.card.hide()};
const nomBoss=()=>S.g3&&S.g3.part>1&&!S.g3.fin?TXT[3].boss2():TXT[S.ph].boss();   /* en phase III, le nom change avec la partie ; la fin rend le sien au Scribe */
function vies(){const T=TXT[S.ph];LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(seuils(),LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:nomBoss(),head:T.eye(),player:LB.tx(CHAPTER.player)});LB.hud.track(S.ph,{trial:!!S.d.trial})}
/* nouvelle partie : l'intro une fois, puis la phase I */
function commence(key,sansIntro){if(!sansIntro&&!DIFFS[key].trial&&!FILM.intro.seen())return FILM.intro.pret(()=>premiere(key));premiere(key,sansIntro)}   /* première fois : l'intro est prête depuis la carte des Flèches ; sinon le menu reste jusqu'à ce qu'elle le soit */
function premiere(key,sansIntro){S=neuf(key,1);LB.menu.hide();LB.pause.hide();if(sansIntro||S.d.trial)entre(1);else if(FILM.intro.seen())annonce(1);else FILM.intro.play(()=>annonce(1))}
/* le texte d'une phase se lit avant sa scène d'entrée, sur le fond de LB.fondTexte où la suite se prépare ; puis la scène, puis le combat sans coupure. Rien en Épreuve, jamais en « Réessayer » (docs/decisions/2026-12-29-raccords-scenes.md) */
function annonce(ph,garde){const va=()=>entre(ph,garde);if(S.d.trial)return va();S.paused=true;LB.fondTexte.annonce(montre,TXT[ph],{prepare:()=>dabord(ph),pret:()=>S.g?S.g.pret:!S.g3||S.g3.pret,onGo:va})}
/* un état neuf, dessiné à blanc : ses calques sont cuits quand le texte s'en va, et rien de la partie ne bouge */
const blanc=(ph,f)=>()=>{const s=S;S=neuf(s.key,ph);try{f()}finally{S=s}},vues4=(ph,m)=>blanc(ph,()=>{S.mode=m;if(S.g)S.g.pret=true;LB.prep.sans(cx,()=>peint(cx,gt))});
/* le combat d'abord (la scène peut se passer tout de suite), puis la première image de l'entrée */
function dabord(ph){LB.prep.lance('p'+ph,[function*(){if(ph>1)while(ph===2?cuitP2():P3.prepare('salle'))yield},...ph<3?[vues4(ph,'play'),vues4(ph,'intro')]:[]])}
/* entrée d'une phase : les PV sont soignés par la règle commune ; la scène d'entrée se passe dès la seconde fois. garde : ce que la partie emporte d'une phase à l'autre */
function entre(ph,garde){const avant=S;S=Object.assign(neuf(avant.key,ph),{mode:'intro'});
  if(garde){S.hp=LB.healFor(S.d.heal,S.hpMax,avant.hp);S.runT=avant.runT;S.hits=avant.hits;S.perfects=avant.perfects}
  LB.leconBouton(false);LB.parfait.reset();TF.reset();LB.feats.phase(CHAPTER.n,ph,{dk:S.dk,trial:!!S.d.trial});ferme();LB.menu.hide();LB.pause.hide();vies();LB.scene.joue('p'+ph+'in',carteEntree,S.d.trial)}
/* une entrée passée va à sa dernière image : le combat ne s'ouvre pas sur un gros plan, et plus aucun bruit de la scène ne part */
function finEntree(){const va=(o,d)=>{if(o&&gt-o.t0<d){S.t0-=d-(gt-o.t0);o.t0=gt-d}};if(S.f)va(S.f.ent,P1T.entree.duree);else if(S.g)va(S.g.pret&&scene(),P2T.entree.duree);else va(S.g3.pret&&S.g3.sg&&S.g3,P3T.entree.len)}
function carteEntree(){LB.scene.fin();finEntree();combat()}
function combat(){LB.scene.coupe();ferme();S.mode='play';S.paused=false;S.suite=gt+TPS.debut;if(S.f)departP1();else if(S.g)departP2();else depart3();vies()}
function carteDefaite(){const T=TXT[S.ph],ep=S.d.trial,o={defaite:true,eye:_('Defeat','Défaite')+' · '+T.eye(),title:nomBoss(),desc:(S.g3&&S.g3.part>1&&T.mort2||T.mort)(),go:ep?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:reessaie,onMenu:menu};
  if(!ep&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();reessaie()}}
  montre(o)}
const finie=n=>[_('Phase I cleared','Phase I terminée'),_('Phase II cleared','Phase II terminée'),_('Phase III cleared','Phase III terminée')][n-1];
function cartePhase(){const T=TXT[S.ph],n=S.ph+1;LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,Math.min(3,n))));if(S.ph===3)LB.store.set(LB.key('end'),'1');
  LB.scene.fin();if(S.d.trial){if(n<=3)entre(n,true);else bilan();return}
  if(n>3)FILM.outro.prepare();
  montre({eye:finie(S.ph),title:nomBoss(),desc:T.fin(),go:_('Continue','Continuer'),onMenu:menu,onGo:()=>n<=3?annonce(n,true):S.d.trial?bilan():fin()})}
function fin(){const va=()=>{ferme();FILM.outro.play(()=>{S.mode='menu';LB.menu.show(false)})};LB.prep.pour()?LB.fondTexte.film($('stage'),FILM.outro,va):FILM.outro.pret(va)}   /* si la carte est passée avant que tout soit prêt, le fond à la lanterne prend la suite ; le film se prépare sous la carte de fin (cartePhase) : elle reste jusqu'à sa première image */
/* fin de l'Épreuve : le tableau de la partie et le record, pas d'outro */
function bilan(){const k=LB.key('best-'+S.key),r=+LB.store.get(k,0)||0,mieux=!r||S.runT<r;if(mieux)LB.store.set(k,String(S.runT));LB.menu.update();
  montre({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:CHAPTER.title,desc:'',go:_('Play again','Rejouer'),onGo:()=>commence(S.key,true),onMenu:menu,
    table:[[_('Time','Temps'),duree(S.runT)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),duree(mieux?S.runT:r),true]]})}
/* on reprend au début de la phase ; en phase III, une défaite contre le Grand Blanc (1 ou 2) reprend au Grand Blanc 1 */
function reessaie(){if(S.d.trial)return commence(S.key,true);const p=S.g3?S.g3.part:0;entre(S.ph);if(p>1)reprend3();combat()}
function menu(){const reprend=S.mode==='play'||!!carte;if(S.mode==='play')S.paused=true;if(!reprend)S.mode='menu';LB.card.hide();LB.pause.hide();LB.menu.show(reprend)}
function pause(p){if(S.mode!=='play')return;S.paused=p;if(p){relache();LB.pause.show()}else LB.pause.hide()}
/* le geste qui vient est-il une tenue ? (réglage « tenir en deux appuis », LB.input) */
function tenueQuiVient(){if(S.mode!=='play'||S.paused)return false;
  if(S.f){const q=cible();return!!q&&(q.g==='tenir'||q.g==='lacher')}
  if(S.g){const b=cibleP2();return!!b&&(b.g==='tenir'||b.g==='lacher')}
  const b=S.g3&&cible3();return!!b&&(GEST[b.k]==='tenir'||GEST[b.k]==='relache')}
/* un seul bouton : un appui bloque, le garder tient */
function appuie(){if(S.mode!=='play'||S.paused||tardC4())return;LB.audio.ensure();$('ward').classList.add('down');if(S.f)return appuieP1();if(S.g)return appuieP2();appuieP3()}
function relache(){$('ward').classList.remove('down');LB.hero.release(S.pl);const tenu=S.held;S.held=false;if(tenu&&S.mode==='play'){if(S.f)relacheP1();else if(S.g)relacheP2();else relacheP3()}}
