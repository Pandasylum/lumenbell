/* ---------- state ---------- */
function makeEmbers(){return Array.from({length:70},()=>({x:rand(0,W),y:rand(0,H),v:rand(14,48),s:rand(1,2.6),ph:rand(0,6.28)}))}
function newGame(){
  LB.feats.phase(1,1,featRun());
  const emb=G?G.embers:makeEmbers();
  G={mode:'title',time:0,bl:{},php:startHP(),bhp:DIFF.bd.hp,blocks:0,grabs:0,
     boss:{s:'idle',t:0,wait:1.5},pl:Object.assign(LB.hero.create(),{x:PX}),
     sparks:[],rings:[],floats:[],trail:[],swTrail:[],sw:{p1:false,p2:false},atk:{last:'',n:0,plain:0},kick:0,wound:0,p2:false,fy:null,jf:null,fin:null,rip:null,restes:null,embers:emb,
     shake:0,flash:0,hurt:0,hitstop:0,recoil:0,endIn:0};
}
/* Remet à zéro les variantes d'attaque du Colosse (durées modifiées, double crochet, souffle enchaîné…). */
function clearMods(b){b.fli=0;b.fyb=false;b.sk=0;b.dbl=false}
/* Récupération commune du boss (LB.RECUP, selon le poids du sort) : comptée depuis l'impact du contre (ok) ou le dernier coup d'un sort raté (rate) ; d : temps déjà passé depuis. Sans contre ni raté (cri de la Fonderie) : T.wait. */
/* POIDS : vif, moyen (par défaut) ou lourd, par sort ; une rage reste moyenne */
const POIDS={marteau:'lourd',flamme:'vif',claws:'vif',wings:'lourd',greatsword:'lourd',sword2:'lourd',charge:'lourd',waves:'lourd',breath:'vif'};
function repart(S,k,d,sort){S.rep=S.time+LB.recup(k,POIDS[sort])-(d||0)}
function reprise(S){const r=S.rep;S.rep=null;return r==null?rand(T.wait[0],T.wait[1]):Math.max(0,r-S.time)}
function toIdle(){
  const b=G.boss;b.s='idle';b.t=0;b.fury=0;clearMods(b);
  b.wait=reprise(G);
}

function start(){
  LB.parfait.reset();
  el.go2.hidden=true;el.table.hidden=true;
  if(RUN.on&&!R&&!Q&&G&&G.mode==='lost'){restartRun();return}
  if(R){
    if(R.mode==='lost'){if(RUN.on)restartRun();else beginP3(true);return}
    if(R.mode==='space'){showMenu(false);return}
    R=null;setPhaseUI(1);newGame();lastP=-1;lastB=-1;hud();
  }
  if(Q){
    if(Q.mode==='lost'){if(RUN.on)restartRun();else beginP2(true);return}
    if(Q.mode==='lake'){if(RUN.on)beginP3();else goPhase(3);return}
    Q=null;setPhaseUI(1);newGame();lastP=-1;lastB=-1;hud();
  }
  if(G.mode==='won'&&G.p2){if(RUN.on)beginP2();else goPhase(2);return}
  if(G.mode==='play'||G.mode==='intro')return;
  const fresh=G.mode==='title';
  if(!fresh)newGame();
  if(fresh)entre1();
  else{G.mode='play';G.boss.wait=1.2}
  el.ov.hidden=true;
  if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
  ensureAudio();
  say(fresh?_('The Watcher takes his post on the bridge. The Colossus arrives.','Le Veilleur prend position sur le pont. Le Colosse arrive.'):_('Fight started.','Combat lancé.'));
}
/* entrées de phase : le texte (goPhase, 60-menu.js), la scène (LB.scene : passable une fois vue, rien en Épreuve), puis le combat, comme aux autres chapitres */
function entre1(){G.mode='intro';G.suite=SUITE.debut();G.it=G.suite?SUITE_T.depart:0;if(!LB.scene.joue(G.suite?'p1suite':'p1in',finEntree1,RUN.on))finEntree1()}   /* suite : l'intro vient d'être vue, l'entrée part de son dernier plan (49-entree-suite.js) */
function finEntree1(){
  if(texteApres&&!RUN.on)return texte1(finEntree1);   /* première fois : le texte se lit ici, l'interface encore masquée */
  LB.scene.fin();SUITE.lache();G.mode='play';G.boss.t=0;G.boss.wait=1.2;say(_('Fight started.','Combat lancé.'));
}
function introStep(dt){
  const a=G.it;G.it+=dt;finPas(G.suite?SUITE_SON:E1_SON,a,G.it);if(G.it>=E1.fin)finEntree1();   /* 49-entrees.js */
}
function press(){
  if(paused)return;
  if(R){rPress();return}
  if(Q){qPress();return}
  if(!G)return;
  if(G.mode==='title'){start();return}
  if(G.mode!=='play')return;
  ensureAudio();
  if(LB.hero.press(G.pl,'block'))sBlockUp()
}
/* Carte de défaite (o : carte à montrer). Épreuve : tout reprendre. Facile : à la 3e défaite sans aide, la carte propose
   d'activer l'aide visuelle (LB.help, décision n° 3 du 28 octobre). */
function deathCard(o){
  if(RUN.on){o.go=_('Restart','Recommencer');o.desc+=_(' A single death sends you back to Phase I.',' Une seule mort te renvoie à la phase I.');return o}
  if(LB.help.defeat()){o.desc+=LB.tx(CHAPTER.help.offer);o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();start()}}
  return o;
}
/* la phase II ou III se cuit d'avance (LB.prep) : sous la carte de victoire, ou au menu des phases */
/* rien ne se prépare pendant un sort (LB.prep.occupe) */
function prepare(n,ms){if(n<2){if(CINE.seen())LB.prep.arrete();else CINE.prepare(ms)}else{const P=[()=>COLOSSE.prepare(n),(n===2?FDN:BEL3).prepare];if(n===3)P.push(...col3Chauffe());/* la mort du Colosse et l'outro s'enchaînent sans coupure : l'outro, quand elle va se jouer, se prépare ici, derrière le texte de la phase III */if(n===3&&!RUN.on&&!LB.hubAgain(RUN.on,OUTRO))OUTRO.derriere('p3',P,ms);else LB.prep.lance('p'+n,P,ms)}}
LB.prep.occupe=()=>{const S=R||Q||G;return!!S&&S.mode==='play'&&S.boss.s!=='idle'};
function showEnd(){
  const win=G.mode==='won';
  const o={onGo:start,onMenu:toMenu,defaite:!win,eye:win?_('Phase I cleared','Phase I terminée'):_('Defeat','Défaite'),
  title:win?_('The Colossus','Le Colosse'):_('Crushed against the stone.','Écrasé sur la pierre.'),
  stats:_('Blocks ','Blocages ')+G.blocks+_(' · Perfects ',' · Parfaits ')+(G.pfs||0)+_(' · Hits taken ',' · Coups subis ')+G.grabs+trStr(1),
  desc:win?(G.p2?_('The Colossus smashes the bridge and dives through the hole into the foundry hidden under the arch, as if he knew the way.',"Le Colosse fracasse le pont et plonge par la brèche dans la fonderie cachée sous l'arche, comme s'il en connaissait le chemin."):_(`Phase II will start with his next attacks.`,`La phase II s'ouvrira avec ses prochaines attaques.`)):_(`The lantern rolls across the stones of the bridge and goes out. Nothing stands in the Colossus's way now: the road to the valleys is open.`,`La lanterne roule sur les pierres du pont et s'éteint. Plus rien ne retient le Colosse : la route des vallées est ouverte.`),
  go:win?(G.p2?_('Continue','Continuer'):_('Play again','Rejouer')):_('Retry phase','Réessayer la phase')};
  LB.card.show(win?o:deathCard(o));if(win&&G.p2)prepare(2);   /* la Fonderie se cuit sous la carte */
}

