/* ---------- flow ---------- */
let lastCard=null;
function setTheme(id){if(LB.audio.music)MUSIC.play(id);else MUSIC.stop()}
/* tier of the music of phase III, read from the state at every music tick, as in Ember Bridge (64-music.js: lvl from R.healed / R.u5 / R.u55):
   form II = 1; 2 once rage 1 is over (the counter hit the boss: rageN >= 1 and rageHp0 cleared, as R.u5 in Ember Bridge); 0 elsewhere */
MUSIC.tierSrc(()=>S.mode==='play'&&S.phase===3&&S.form===2?(S.rageHp0==null?Math.min(3,1+(S.rageN||0)):Math.min(3,S.rageN||0)||1):0);   // 3 = after rage 2 (4th music file, as the last tier of Ember Bridge)
/* cards of the series (LB.card, declarative): kept in lastCard so that « Resume » from the menu shows it again */
function showCard(o){lastCard=o;LB.card.show(o)}
function hideCard(){LB.card.hide()}
/* phase cinematics (in, out, p2): the series rule (LB.scene, shared/js/25-scene.js): watched once, then skippable; nothing plays in the Trial */
function playCine(id,k,cb){
  const fk=S.mode==='ko'&&(id===2||id===1)&&k==='out';   // phase I: the final blow runs into the death without a cut (particles, shake and the Voice's pose go on)
  LB.pause.hide();MUSIC.stop();S.phase=id;resetCine(S);if(!fk)S.parts=[];S.cine={k,t0:gt};S.cineCb=cb;S.mode='cine';S.paused=false;
  S.flashT=-9;if(!fk)S.shake=0;
  hideCard();hud();MUSIC.bed(id);   /* entrée de phase : pas de musique, seulement l'ambiance (comme le C3) ; le morceau part au bouton Commencer */
  if(!LB.scene.joue(id+k,endCine,S.d.trial))endCine();
}
function endCine(){if(S.mode!=='cine')return;if(S.cine&&S.cine.k==='in')MUSIC.stop();   /* carte d'ouverture en silence, le morceau repart au bouton (comme le C1) */LB.scene.fin();const cb=S.cineCb;S.cineCb=null;resetCine(S);MUSIC.bedStop();S.mode='card';cb&&cb()}
/* intro and outro in the series frame (LB.cine, shared/js/24-cine.js): the chapter draws the shot in the module's canvas
   (ctx swapped for the draw), the module draws the frame (cartons, fades, caption, Skip). Game time (gt, particles) runs
   with the game loop as before; only when the loop is stopped (menu open, replay) does it follow the module's time. */
function cineScene(fn,vig){return(p,t,lt,st,cx)=>{const g=ctx;ctx=cx;try{ctx.save();fn(t);ctx.restore();
  if(vig){const v=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}}finally{ctx=g}}}
/* the prologue: played once (flag lb-ch2-intro, written at the end or on Skip), then only by PRO.replay */
const AMORCE_C2={intro:[0,1,2,3,4].flatMap(i=>[[i,0],[i,3],[i,5.5]]),outro:[0,1,2,3,4].flatMap(i=>[[i,0],[i,3],[i,5.5]]).concat([[4,6.05]])};   /* instants dessinés à blanc avant le film : tools/amorces.js */
const PRO=LB.cine.create({key:'intro',amorce:AMORCE_C2.intro,scenes:()=>CINE_D.intro.map((d,i)=>({d,txt:()=>i<4?PCAP_TXT()[i]:'',draw:cineScene(drawPrologue)})),
  onTick:t=>{if(!$('menu').hidden)gt=S.proT0+t},onEnd:()=>CDA.free()});   // menu open (replay): the game loop is stopped, game time follows the module's
function playPrologue(cb){DA2.enter('intro');MUSIC.stop();S.mode='prologue';S.proT0=gt;S.cineDone={};S.parts=[];S.proCb=cb;hideCard();if(LB.audio.music)MUSIC.score('musique-intro');$('skip').hidden=true;$('hdEye').textContent='Prologue';PRO.play(endPrologue)}
function endPrologue(){if(S.mode!=='prologue')return;const cb=S.proCb;S.proCb=null;MUSIC.bedStop();$('skip').hidden=true;S.mode='card';cb&&cb()}
/* replay from the menu (button ▶ Intro, as in Chapter I): the prologue plays over the menu even if seen; the game state
   (mode, game time, particles, a paused fight) is left as it was and restored at the end */
/* replay of the epilogue from the menu (button ▶ Outro, after the true ending, as in Chapter I): over the menu, game state kept */
function replayEpilogue(cb){if(EPI.playing())return;const keep={gt,t0:S.epT0,parts:S.parts,done:S.cineDone,shake:S.shake};
  S.epT0=gt;S.parts=[];S.cineDone={};MUSIC.stop();MUSIC.bedStop();if(LB.audio.music)MUSIC.score('musique-outro',()=>setTheme(4));
  EPI.replay(()=>{gt=keep.gt;S.epT0=keep.t0;S.parts=keep.parts;S.cineDone=keep.done;S.shake=keep.shake;if(!$('menu').hidden)setTheme(4);cb&&cb()})}
function replayPrologue(cb){if(PRO.playing())return;const keep={gt,t0:S.proT0,parts:S.parts,done:S.cineDone};
  S.proT0=gt;S.parts=[];S.cineDone={};MUSIC.stop();if(LB.audio.music)MUSIC.score('musique-intro');
  PRO.replay(()=>{gt=keep.gt;S.proT0=keep.t0;S.parts=keep.parts;S.cineDone=keep.done;MUSIC.bedStop();if(!$('menu').hidden)setTheme(4);cb&&cb()})}
const learnFresh=()=>({th:null,suite:null,first:false});
function resetPhaseState(){LB.parfait.reset();Object.assign(S,LB.rageState.fresh(),{frz:null,frzOff:null,koV:null,shardGone:null,room:null,trace:null,presK:0,presR:null,rpA:0,rpFlip:0,reA:0,peA:0,angerShown:false,roarT:-9,roarD:0,hide:null,walkLegs:null,bodyBob:0,threats:[],pat:null,cnt:null,koShown:false,koBurst:false,deadShown:false,broken:0,ecPhi:0,holding:false,pulse:0,domeT0:null,pl:newPl(),fat:null,holdEnd:-9,tenir:false,brise:null,domeBurst:null,post:null,rust:null,murC:0,murT:null,p4glas:null,ble:[],wounds:0,woundT:-9,woundTs:[],glasN:0,lastCombo:false,echoes:[],still:0,hitstop:0,flashHit:0,recoil:0,rings:[],bossHurtT:null,rip:null,epave:0,...(S.phase===3&&S.form===2?{}:{haub:0,restes:[]})})}
/* hauts faits (shared/js/31-feats.js) : difficulté et Épreuve de l'essai, passées à LB.feats.phase au départ de chaque phase (rang gpOf : 1 la Voix, 2 le Roi de rouille, 3 le Phare) */
const featRun=()=>({dk:S.dk==='easy'?'easy':S.d.hard?'hard':'normal',trial:!!S.d.trial});
function enterPhase(id,o){o=o||{};LB.feats.phase(2,gpOf(id),featRun());
  S.phase=id;S.form=1;S.bossMax=id===3?S.d.bd.hp3:S.d.bd.hp;S.bossHp=S.bossMax;S.hp=o.first?S.hpMax:LB.healFor(S.d.heal,S.hpMax,S.hp);   // heal rule shared: true = full refill, a number = that many HP capped at the starting HP (trial: +1)
 resetPhaseState();S.learn=learnFresh();   // learning the hold: until its first success (LB.lecon)
  hud();playCine(id,'in',beginPlay);
}
/* le texte d'une phase se lit avant sa scène d'entrée, sur le fond de LB.fondTexte où la suite se prépare ; puis la scène, puis le combat sans coupure. Rien en Épreuve, jamais en « Réessayer » (docs/decisions/2026-12-29-raccords-scenes.md) */
function annonce(id,suite){if(S.d.trial)return suite();const P=PH[id];MUSIC.stop();hideMenu();S.mode='card';S.paused=true;showCard({plein:true,eye:P.eye(),title:P.boss(),desc:P.desc(),go:_('Start','Commencer'),prepare:()=>{if(LB.prep.pour()!=='p'+id)phaseQuiVient(id)},onGo:()=>{S.paused=false;suite()}})}
function beginPlay(){hideCard();S.mode='play';S.paused=false;S.nextAt=gt+1.1;setTheme(S.phase);try{$('ward').focus({preventScroll:true})}catch(e){};hud();say(PH[S.phase].head())}
function phaseCleared(){
  MUSIC.stop();const id=S.phase;
  if(id===3&&S.form===1){if(!LB.feats.hits())LB.feats.award('2-head');playCine(3,'p2',()=>{S.form=2;S.bossHp=S.bossMax;resetPhaseState();hud();beginPlay()});return}
  LB.feats.won(2,gpOf(id),{hp:S.hp,final:id===3});   // phase gagnée : « sans être touché », une seule vie, défaites, fin du chapitre et Épreuve (la phase III : forme II)
  LB.store.set(LB.key('unl'),String(Math.max(+LB.store.get(LB.key('unl'),1),Math.min(3,gpOf(id)+1))));
  if(id===3){playCine(3,'out',()=>clearedCard(3));return}
  const kf=id===2&&S.mode==='ko'?(k=>({P:Object.assign({},VA.pose(0,0,k,false)),ko:k}))(clamp((gt-S.koT)/2,0,1)):null;   // the Voice's last pose, taken up by the cinematic (86-cine-voix-mort.js)
  playCine(id,'out',()=>clearedCard(id));S.koFrom=kf;
}
const PRET_III=[0,.5,1,1.5,2,2.4,3,3.3,3.8,5,5.4,7,9,11,11.4,12.4,14,16,18.3,18.8,20.4];   /* s de l'entrée de la Sans-Fond */
/* la phase qui vient se prépare pendant la carte (LB.prep) : son décor dessiné à blanc, avec un état neuf, puis les pièces de l'Ancien */
function phaseQuiVient(id,ms){const blanc=()=>{const c=ctx,s=S;S=Object.assign({},s,{phase:id,form:1,mode:'cine',still:0,threats:[],cnt:null,wounds:0,broken:0});ctx=LB.prep.toile();try{[bg1,bg2,bg3][id-1]()}finally{ctx=c;S=s}},
  epave=()=>{const c=ctx;ctx=LB.prep.toile();try{CA.epave()}finally{ctx=c}};   // the wreck the phase III entry starts from
  /* sa scène d'entrée, dessinée à blanc aux instants où quelque chose se cuit (tests/froid.js, DETAIL=1) */
  const scene=t=>()=>{const c=ctx,s=S,z=SC;S=Object.assign({},s,{phase:id,form:1,parts:[],threats:[],cnt:null,wounds:0,broken:0,still:0});resetCine(S);S.cine={k:'in',t0:gt-t};S.mode='cine';ctx=ctxMain;SC=SCm;try{LB.prep.sans(ctx,()=>{ctx.setTransform(SC,0,0,SC,0,0);cineBoss()})}finally{ctx=c;S=s;SC=z}};
  LB.prep.lance('p'+id,id===1?[blanc,function*(){while(!ANCIEN.cuire())yield},()=>LB.grands.cuire([RAGE.ton,...SOUFFLE.tons])]:[blanc,epave,...(id===3?PRET_III:[]).map(scene)],ms)}
function clearedCard(id){S.mode='card';S.still=id;const next=ORDER[gpOf(id)];if(next)phaseQuiVient(next);
  if(S.d.trial){if(id===3)victory();else enterPhase(next);return}
  showCard({eye:[null,_('Phase II cleared','Phase II terminée'),_('Phase I cleared','Phase I terminée'),_('Phase III cleared','Phase III terminée')][id],title:PH[id].boss(),desc:PH[id].end(),
    go:_('Continue','Continuer'),onGo:id===3?()=>{S.epAgain=LB.hubAgain(S.d.trial,EPI);if(S.d.trial||S.epAgain)victory();else playEpilogue(victory)}:()=>annonce(next,()=>enterPhase(next)),onMenu:id===3?null:showMenu});
}
function fmt(t){const m=Math.floor(t/60),s=Math.floor(t%60);return m+':'+String(s).padStart(2,'0')}
function victory(){S.mode='won';if(MUSIC.cur!==4)setTheme(4);
  LB.store.set(LB.key('end'),'1');LB.menu.update();   // true ending seen (lb-ch2-end): « ▶ Outro » in the menu, Trial opened if TRIAL_OPEN is false
  const t=S.runT,key=LB.key('best-'+S.dk),rec=+LB.store.get(key,0);let isRec=false;
  if(S.full&&(!rec||t<rec)){LB.store.set(key,String(t));isRec=true}
  const best=S.full?(isRec?t:rec):rec;
  showCard(LB.hubEnd({eye:_('Victory','Victoire')+' · '+S.d[LB.lang.cur],title:_('Chapter II · Silent Bells','Chapitre II · Silent Bells'),
    table:[[_('Time','Temps'),fmt(t)],[_('Hits taken','Coups subis'),S.hits],[_('Perfects','Parfaits'),S.perfects],[_('Best time','Meilleur temps'),best?fmt(best):'—',true]],
    desc:(isRec?_('New record. ','Nouveau record. '):'')+(S.full?'':_('Records only count for runs started from the beginning.','Le record ne compte que pour une partie lancée depuis le début.')),
    go:_('Play again','Rejouer'),onGo:()=>startRun(S.dk),onMenu:showMenu},2,S.d.trial,S.epAgain,showMenu));   // from the hub, outside the Trial: « Chapters » goes back to the hub
}
/* one defeat card per phase (decision of Kevin, 5 November 2026): eye, title and body are all shown, as in Chapter I; keyed by the game number 1..3 */
const DEFEAT=[null,
 {eye:()=>_('Defeat · Phase I','Défaite · Phase I'),title:()=>_('Lost in the Mirror Hall.','Perdu dans la salle des reflets.'),
  body:()=>_('The echoes confused him. He followed a light with no shadow, a reflection, and the water closed over him.',"Les échos l'ont troublé. Il a suivi une lueur sans ombre, un reflet, et l'eau s'est refermée sur lui.")},
 {eye:()=>_('Defeat · Phase II','Défaite · Phase II'),title:()=>_('Struck down in the Hold.','Terrassé dans la cale.'),
  body:()=>_("Dragged down into the rust, he hears nothing but the Elder's bell.","Emporté dans la rouille, il n'entend plus que le glas de l'Ancien.")},
 {eye:()=>_('Defeat · Phase III','Défaite · Phase III'),title:()=>_('Swept away on the Reefs.','Emporté sur les récifs.'),
  body:()=>_('The sea takes the Watcher and keeps him.','La mer emporte le Veilleur, puis le garde.')}];
function deathCard(){MUSIC.stop();const tr=S.d.trial,DF=DEFEAT[gpOf(S.phase)];
  const o={defaite:true,eye:DF.eye(),title:DF.title(),
    desc:DF.body()+(tr?' '+_('A single death sends you back to Phase I.','Une seule mort te renvoie à la phase I.'):''),
    go:tr?_('Restart','Recommencer'):_('Retry phase','Réessayer la phase'),onGo:()=>tr?startRun(S.dk,true):retryPhase(),onMenu:showMenu};
  // Easy: on the 3rd defeat without help, the card offers to enable it (LB.help, decision 3 of 28 October), on a line under the buttons
  if(!tr&&LB.help.defeat()){o.go2=LB.helpOffer();o.onGo2=()=>{LB.help.enable();retryPhase()}}
  showCard(o);
}
/* retry: from the start of the phase; in phase III that is form I, even after a defeat in form II (as in Ember Bridge) */
function retryPhase(){LB.feats.phase(2,gpOf(S.phase),featRun());S.hp=S.hpMax;S.bossHp=S.bossMax;S.form=1;resetPhaseState();S.learn=learnFresh();S.mode='card';hud();beginPlay()}
function startRun(dk,noPro){
  S=fresh(dk);S.full=true;S.phase=2;S.form=1;S.cineDone={};
  hideMenu();hud();
  const va=()=>enterPhase(2,{first:true});if(noPro||S.d.trial)va();else if(PRO.seen())annonce(2,va);else LB.fondTexte.vers($('stage'),PRO,()=>playPrologue(()=>annonce(2,va)));
}
function startAt(dk,gp){$('pause').hidden=true;hideMenu();S=fresh(dk);S.full=false;S.cineDone={};const id=ORDER[gp-1];annonce(id,()=>enterPhase(id,{first:true}))}   // a phase chosen in the menu or on the frieze
function jumpPhase(gp){if(!S.d.trial&&S.mode!=='menu')startAt(S.dk,gp)}
function showMenu(){
  DA2.enter('menu');   // the graphic planes of the fight are freed on the way back to the menu
  const wasPlay=S.mode==='play';if(wasPlay)S.paused=true;
  if(S.mode==='cine'||S.mode==='prologue'||S.mode==='epilogue'||S.mode==='won'||S.mode==='dead'){S.mode='menu';lastCard=null}
  const resume=wasPlay||(S.mode==='card'&&!!lastCard);
  hideCard();LB.pause.hide();if(!resume)LB.scene.coupe();LB.menu.show(resume);
  MUSIC.bedStop();setTheme(4);
}
function hideMenu(){LB.menu.hide()}
function setPause(p){if(S.mode!=='play'){if(!p){S.paused=false;LB.pause.hide()}return}S.paused=p;if(p){up();LB.pause.show()}else{LB.pause.hide();if(MUSIC.cur==null)setTheme(S.phase)}}

