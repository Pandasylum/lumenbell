/* ---------- déroulé : menu, intro, entrée de phase, combat, carte de fin, outro ---------- */
let carte=null;   /* carte en cours, reprise au retour du menu */
const montre=o=>{carte=o;S.mode='card';LB.card.show(o)},ferme=()=>{carte=null;LB.card.hide()},vu=k=>LB.store.get(LB.key(k),'0')==='1';
/* phase III : le nom change avec la partie */const nomBoss=()=>S.ph===3&&S.part===2?TXT[3].boss2():TXT[S.ph].boss();
function vies(){const T=TXT[S.ph];LB.hud.player(S.hp,S.hpMax);LB.hud.boss(S.bossHp,S.bossMax,LB.hud.marks(seuils(),LB.BOSS_RULES.finalHp));
  LB.hud.set({boss:nomBoss(),head:T.eye(),player:LB.tx(CHAPTER.player)});LB.hud.track(S.ph,{trial:!!S.d.trial})}
/* nouvelle partie : l'intro une fois, puis la phase I */
function commence(key,sansIntro){if(!sansIntro&&!DIFFS[key].trial&&!FILM.intro.seen())return LB.fondTexte.vers($('stage'),FILM.intro,()=>premiere(key));premiere(key,sansIntro)}   /* première fois : l'intro est prête depuis la carte des Flèches ; sinon le fond à la lanterne l'attend (LB.fondTexte.vers) */
function premiere(key,sansIntro){S=neuf(key,1);LB.menu.hide();LB.pause.hide();if(sansIntro||S.d.trial)entre(1);else if(FILM.intro.seen())annonce(1);else FILM.intro.play(()=>annonce(1))}
/* le texte d'une phase se lit avant sa scène d'entrée, sur le fond de LB.fondTexte où la suite se prépare ; puis la scène, puis le combat sans coupure. Rien en Épreuve, jamais en « Réessayer » (docs/decisions/2026-12-29-raccords-scenes.md) */
function annonce(ph,garde){const va=()=>entre(ph,garde);if(S.d.trial)return va();S.paused=true;LB.fondTexte.annonce(montre,TXT[ph],{prepare:()=>dabord(ph),onGo:va})}
/* un état neuf, dessiné à blanc : ses calques sont cuits quand le texte s'en va, et rien de la partie ne bouge */
const blanc=(ph,f)=>()=>{const s=S;S=neuf(s.key,ph);try{f()}finally{S=s}};
/* le combat d'abord (la scène peut se passer tout de suite), puis des instants de l'entrée */
function dabord(ph){const vue=t=>blanc(ph,()=>{AV.porte(ph>1?2:0);PHASES[ph].debut();if(t==null)S.mode='play';else{S.mode='intro';S.film=PHASES[ph].entree();S.film.i=99;S.t0=gt-Math.min(t,S.film.len)}PIECE5.une(()=>LB.prep.sans(cx,()=>peint(cx)))});
  LB.prep.lance('p'+ph,[vue(),...[.9,3,5,7,9,11].map(vue)])}
/* entrée d'une phase : les PV sont soignés par la règle commune ; la scène d'entrée se passe dès la seconde fois. garde : ce que la partie emporte d'une phase à l'autre */
function entre(ph,garde,part){const avant=S;S=Object.assign(neuf(avant.key,ph),{mode:'intro',part});
  if(garde){S.hp=LB.healFor(S.d.heal,S.hpMax,avant.hp);S.runT=avant.runT;S.hits=avant.hits;S.perfects=avant.perfects}
  LB.leconBouton(false);LB.parfait.reset();FORTS.reset();if(!(part===2))LB.feats.phase(CHAPTER.n,ph,{dk:S.dk,trial:!!S.d.trial});ferme();LB.menu.hide();LB.pause.hide();vies();/* assis ou couché, il garde ses blessures de la phase I */AV.porte(ph>1?2:0);PHASES[ph].debut();S.film=S.d.trial?null:PHASES[ph].entree();if(S.film)S.film.i=0;LB.scene.joue('p'+ph+'in',carteEntree,S.d.trial)}
/* une entrée passée va à sa dernière image, et plus aucun bruit de la scène ne part ; la caméra finit de se poser derrière la fiche */
function finEntree(){if(S.film){const f=S.film;S.t0=Math.min(S.t0,gt-f.len);const q=f.cam(f.len);if(q)S.cam0=[gt,q];S.film=null}S.mode='card'}
function carteEntree(){LB.scene.fin();finEntree();commenceCombat()}
function commenceCombat(){LB.scene.coupe();ferme();S.mode='play';S.paused=false;S.suite=gt+TPS.debut;vies()}
function carteDefaite(){const T=TXT[S.ph],ep=S.d.trial,o={defaite:true,eye:_('Defeat','Défaite')+' · '+T.eye(),title:nomBoss(),desc:S.ph===3&&S.part===2?T.mort2():T.mort(),go:ep?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:reessaie,onMenu:menu};
  if(!ep&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();reessaie()}}
  montre(o)}
const finie=n=>[_('Phase I cleared','Phase I terminée'),_('Phase II cleared','Phase II terminée'),_('Phase III cleared','Phase III terminée')][n-1];
function cartePhase(){const T=TXT[S.ph],n=S.ph+1;LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1)||1,Math.min(3,n))));if(S.ph===3){LB.store.set(LB.key('end'),'1')}
  LB.scene.fin();if(S.d.trial){if(n<=3)entre(n,true);else bilan();return}
  if(n>3)FILM.outro.prepare();
  montre({eye:finie(S.ph),title:nomBoss(),desc:T.fin(),go:_('Continue','Continuer'),onMenu:menu,onGo:()=>n<=3?annonce(n,true):S.d.trial?bilan():fin()})}
function fin(){const va=()=>{ferme();FILM.outro.play(()=>{S.mode='menu';LB.menu.show(false)})};LB.fondTexte.vers($('stage'),FILM.outro,va)}   /* si la carte est passée avant que tout soit prêt, le fond à la lanterne prend la suite ; le film se prépare sous la carte de fin (cartePhase) : elle reste jusqu'à sa première image */
/* fin de l'Épreuve : le tableau de la partie et le record, pas d'outro */
function bilan(){const k=LB.key('best-'+S.key),r=+LB.store.get(k,0)||0,mieux=!r||S.runT<r;if(mieux)LB.store.set(k,String(S.runT));LB.menu.update();
  montre({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:CHAPTER.title,desc:'',go:_('Play again','Rejouer'),onGo:()=>commence(S.key,true),onMenu:menu,
    table:[[_('Time','Temps'),duree(S.runT)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),duree(mieux?S.runT:r),true]]})}
function relance(part){entre(S.ph,null,part);LB.scene.coupe();finEntree();commenceCombat()}
function reessaie(){if(S.d.trial)return commence(S.key,true);relance()}   /* après une défaite : toujours la partie 1 */
function menu(){const reprend=S.mode==='play'||!!carte;if(S.mode==='play')S.paused=true;if(!reprend)S.mode='menu';LB.card.hide();LB.pause.hide();LB.menu.show(reprend)}
/* pause du jeu ; le nom pause est celui du rythme des sorts (17-rythme.js) */
function suspend(p){if(S.mode!=='play')return;S.paused=p;if(p){relache();LB.pause.show()}else LB.pause.hide()}
/* un seul bouton : un appui bloque, saute ou frappe selon ce qui vient ; gardé, il lève le dôme quand le prochain coup est un sort à tenir */
function appuie(){if(S.mode!=='play'||S.paused)return;LB.audio.ensure();$('ward').classList.add('down');PHASES[S.ph].appuie()}
function relache(){$('ward').classList.remove('down');LB.hero.release(S.pl);S.held=false;if(S.mode==='play')PHASES[S.ph].relache();else S.dome.t0=null}
const tenueQuiVient=()=>S.mode==='play'&&!S.paused&&PHASES[S.ph].tenue();
/* ---- un pas de jeu ---- */
function sonsFilm(t){const f=S.film;while(f&&f.i<f.sons.length&&f.sons[f.i][1]<=t){const q=f.sons[f.i++];if(t-q[1]<.25)LB.audio.play(q[0],{vol:q[2],rate:q[3]||1})}}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);const e=gt-S.t0,f=S.film,P=PHASES[S.ph];if(P.devance&&S.mode!=='ko')P.devance();
  if(S.mode==='intro'){if(!f||e>=f.len)carteEntree();else sonsFilm(e);return}
  if(S.mode==='dead'){if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){const suite=S.apres||cartePhase;if(!f){if(e>=LB.scene.chute())suite()}else if(e+(f.dec||0)>=f.len)suite();else sonsFilm(e+(f.dec||0));return}
  if(S.mode!=='play'){PHASES[S.ph].pret();return}
  S.runT+=dt;LB.hero.step(S.pl,dt);PHASES[S.ph].avance(dt)}
