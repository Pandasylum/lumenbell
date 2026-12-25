/* ---------- ce que les trois phases partagent : coups reçus, coups portés, mort, victoire, horloge ----------
   Chaque phase range sa mécanique et son image dans COMBAT[n] = {
     debut()     la phase commence (ou recommence) ; prepare() : ses dessins se cuisent, une seule fois ;
     avance(dt)  un pas de jeu, en mode 'play' ; meurt(dt) : la même chose une fois le Veilleur tombé (facultatif) ;
     tenus()     les sorts à tenir en cours (LB.tenir) ; appuie() : rend le geste de l'appui, 'block' ou 'dodge', ou rien s'il s'en charge ;
     sons()      ses bruits, à chaque pas, scènes comprises (facultatif) ;
     peint(c,t)  toute l'image ; marques() : les gestes à venir, pour la frise ; cible() : le point du boss que visent les éclats ;
     film        {entree, fin} : durées de ses deux scènes (s) }.
   Phase I : 23-p1-jeu.js. Phases II et III : 40-gris.js, en attendant leurs planches. */
const COMBAT={};
const TF=LB.fx.temps([[150,215],[190,225],255]);   /* temps forts : caméra qui se resserre et gerbe d'éclats */
const borne=v=>v<0?0:v>1?1:v,secousse=n=>{S.shake=Math.max(S.shake,n)};
LB.parfait.init({son:(k,v,r)=>son(k,v,r),stop:d=>LB.impact.stop(d),choc:k=>secousse(CHOC.parfait*k),cible:()=>COMBAT[S.ph].cible(),fixe:()=>LB.motion.reduced()});
/* le Veilleur prend un coup ; ecart : secondes avant le prochain, geste : 'tap' ou 'hold' */
function blesse(ecart,geste){LB.parfait.fin();LB.hero.hurt(S.pl,ecart);S.hp--;S.hits++;S.hurtT=gt;S.held=false;son('touche');secousse(CHOC.touche);LB.feats.hit(geste);vies();if(S.hp<=0)meurt()}
/* le boss prend un coup ; n : 1, ou 2 si toute la série était parfaite. Rend vrai s'il tombe */
function frappe(n){n=LB.bossDmg(S.bossHp,seuils(),n);LB.parfait.contre(n>=2);S.bossHp=Math.max(0,S.bossHp-n);S.coup={t:gt};LB.impact.stop();vies();if(S.bossHp<=0)tombe();return S.bossHp<=0}
function meurt(){S.mode='dead';S.t0=gt;S.serie=null;LB.feats.lost(CHAPTER.n,S.ph)}
function tombe(){S.mode='ko';S.t0=gt;S.serie=null;LB.scene.joue('p'+S.ph+'out',cartePhase,S.d.trial);LB.feats.won(CHAPTER.n,S.ph,{hp:S.hp,final:S.ph===3})}
/* le dôme : levé quand le bouton est gardé et que le prochain geste se tient. Rend les sorts tenus qui viennent de finir (LB.tenir) */
function dome(suivant,L){if(S.held&&suivant&&suivant.g!=='tap'&&gt>=suivant.a-TPS.tenir)LB.tenir.leve(S.dome,gt);const R=LB.tenir.pas(S.dome,L,gt);if(S.held&&S.dome.brise===gt)S.held=false;return R}
function avance(dt){S.shake=Math.max(0,S.shake-dt*CHOC.baisse);const e=gt-S.t0,K=COMBAT[S.ph];if(K.sons)K.sons();
  if(S.mode==='intro'){if(S.d.trial||e>=K.film.entree)carteEntree();return}
  if(S.mode==='dead'){if(K.meurt)K.meurt(dt);if(e>=TPS.mort)carteDefaite();return}
  if(S.mode==='ko'){if(e>=(S.d.trial?Math.min(LB.scene.chute(),K.film.fin):K.film.fin))cartePhase();return}
  if(S.mode!=='play')return;
  S.runT+=dt;LB.hero.step(S.pl,dt);K.avance(dt)}
/* aide visuelle : la frise commune, la même pour tous les gestes. (x, y) : pieds du Veilleur */
function frise(c,x,y){if(S.mode!=='play'||!LB.help.on())return;const m=COMBAT[S.ph].marques();if(m&&m.length)LB.cue.track(c,x,y-LB.CUE_T.y,m,LB.hero.dur('block').act,S.held)}
function peint(c,t){const k=c.canvas.width/W,sh=LB.motion.reduced()?0:S.shake;c.setTransform(k,0,0,k,0,0);c.save();c.translate(Math.sin(t*71)*sh*.5,Math.cos(t*57)*sh*.35);COMBAT[S.ph].peint(c,t);c.restore()}
