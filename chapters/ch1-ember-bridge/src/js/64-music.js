/* ---------- musique : tout est en fichiers (sounds/musique-*.mp3, LB.audio.play), vrais instruments ; plus aucune synthèse ----------
   Boucles : chaque fichier contient une période + 3 s de queue ; on ne boucle pas (pas de loop), on programme le tour suivant à la période exacte, la queue se superpose au tour suivant.
   Décision : docs/decisions/2026-12-22-c1-musiques.md. Scripts et notes : dossier du projet, son/theme-c1/scripts. */
/* Fichiers de musique : période d'un tour (secondes, exacte) par fichier. Le niveau (lvl) du combat : 1 phase I, 2 phase II, 3 début de la phase III,
   4 après le regain de vie, 5 puis 6 aux deux rages suivantes. Les niveaux sonores entre paliers sont déjà dans les fichiers (aucune atténuation ici). */
const MFILE={menu:{n:'musique-menu',P:58.181818},space:{n:'musique-large',P:32},
  1:{n:'musique-p1',P:38.4},2:{n:'musique-p2',P:34.285714},3:{n:'musique-p3-1',P:30.967742},4:{n:'musique-p3-2',P:27.042254},5:{n:'musique-p3-3',P:25.6},6:{n:'musique-p3-4',P:24}};
/* Final du combat : trois fichiers, chacun part à son instant de la table FIN (40-p3-logic.js) ; après une pause, seuls ceux qui restent à venir partent */
const MFIN=[['musique-finale-1','debut'],['musique-finale-2','coup'],['musique-finale-3','chute']];
/* Montée d'une rage : le choc du fichier tombe à RISE.choc s ; instant voulu du choc : cri d'agonie, première rage, dernière rage */
const RISE={choc:1.2,cri:1.2,rage:1.3,derniere:1.5};
/* volumes de départ de chaque bus (rise : montées des rages) ; fondus (s) : changement de piste, arrêt net (pause, onglet masqué, Musique coupée) */
const MVOL={menu:.45,game:.6,rise:.6,finale:.65,space:.7,cine:.7};
const MT={ahead:.6,fade:.25,cut:.02,delay:.08,retry:1000,step:60};
const musLvl=()=>R?(R.healed?(R.u55?6:R.u5?5:4):3):Q?2:1;
/* Bande-son d'une cinématique (intro, outro) : un fichier joué une fois, du début de la séquence jusqu'à sa fin ou à « Passer ». Fichier pas encore décodé : réessai pendant MT.retry ms au plus. */
function bandeSon(nom){
  let h=null,iv=0;
  const stop=()=>{clearInterval(iv);iv=0;if(h){try{h.stop()}catch(e){}h=null}};
  return{stop,start(){
    stop();const t0=performance.now();
    const go=()=>{let x=null;try{x=LB.audio.sound?LB.audio.play(nom,{bus:'mus',vol:MVOL.cine}):null}catch(e){}
      if(x){h=x;clearInterval(iv);iv=0}else if(performance.now()-t0>MT.retry){clearInterval(iv);iv=0}};
    go();if(!h&&!iv)iv=setInterval(go,MT.step);
  }};
}
/* Scènes sonores : chaque scène ne décode que son groupe de sons (dossiers de chapters/ch1-ember-bridge/sounds/ : menu, intro, phase1, phase2, phase3, outro ; la racine = groupe commun,
   toujours gardé : bruitages qui servent dans plusieurs scènes) ; LB.audio.scene(scène, en avance) charge en avance la scène suivante et libère les tampons des autres (le fichier compressé reste).
   La fin du combat (finale), le plan large et l'outro forment la scène « outro ». Décision : docs/decisions/2026-11-28-charger-par-scene.md. */
const SCENE_NEXT={intro:'phase1',phase1:'phase2',phase2:'phase3',phase3:'outro',outro:'menu'};
const SCENE_WAIT=2000;   /* ▶ Intro / ▶ Outro du menu : attente maximale (ms) du décodage de la bande son avant de lancer la cinématique */
/* scène du jeu en cours (hors menu et cinématiques) */
function sceneGame(){
  if(R)return R.mode==='finale'||R.mode==='space'?'outro':'phase3';
  return Q?'phase2':'phase1';
}
let sceneHold=null;   /* scène demandée avant que sa cinématique ne démarre (▶ Intro / ▶ Outro du menu) */
function sceneNow(){
  if(sceneHold)return sceneHold;
  if(CINE.playing())return 'intro';
  if(OUTRO.playing())return 'outro';
  if(!menuEl.hidden)return 'menu';
  return sceneGame();
}
/* scènes à charger en avance : depuis le menu, la partie reprenable (si une est en cours) et le début du jeu (l'intro tant qu'elle n'a pas été vue) */
function sceneAhead(sc){
  if(sc!=='menu')return SCENE_NEXT[sc];
  const S=R||Q||G,a=[];
  if(S&&(S.mode==='play'||S.mode==='intro'))a.push(sceneGame());
  a.push(CINE.seen()?'phase1':'intro');
  return a;
}
function sceneTick(){
  try{const sc=sceneNow();LB.audio.sceneIf(sc,sceneAhead(sc))}catch(e){}   /* outil commun : scene() seulement au changement */
}
/* lance cb quand la bande son nom est décodée (au plus max ms ; tout de suite si le fichier n'est pas dans la page : copie de test, groupe absent) */
function whenSound(grp,nom,cb,max){
  const t0=performance.now(),st=()=>LB.audio.packs()[grp];
  sceneHold=grp;sceneTick();
  (function w(){if(!st()||st()==='fail'||LB.audio.has(nom)||performance.now()-t0>max){try{cb()}finally{sceneHold=null}}else setTimeout(w,40)})();
}
const MUS={cur:null,key:null,tr:null,t:0,n:0,ctx:null,bus:{}};
function musKind(){
  const AC=LB.audio.ctx;
  if(!LB.audio.sound||!LB.audio.music||!AC||AC.state!=='running')return null;
  if(CINE.playing()||OUTRO.playing())return null;   /* l'intro et l'outro portent toute leur bande son */
  if(!menuEl.hidden)return 'menu';
  if(paused)return null;
  if(R&&R.mode==='finale')return R.fin.t>=FIN.large?'space':'finale';   /* le plan large reprend le thème de la fin (la musique du final s'est tue) */
  if(R&&R.mode==='space')return 'space';
  const S=R||Q||G;
  return S&&(S.mode==='play'||S.mode==='intro')&&el.ov.hidden?'game':null;
}
/* fin d'une piste de fichier : fondu de fade s (arrêt net si fade est petit), puis toutes ses sources programmées sont arrêtées */
function musEnd(tr,now,fade){
  if(!tr)return;
  const g=tr.g.gain;g.cancelScheduledValues(now);g.setTargetAtTime(0,now,fade/4);
  tr.hs.forEach(h=>h.stop(now+fade));tr.hs=[];
  if(fade<=MT.cut){try{tr.g.disconnect()}catch(e){}}else setTimeout(()=>{try{tr.g.disconnect()}catch(e){}},fade*1000+400);
}
function musTick(){
  sceneTick();   /* groupes de sons de la scène, avant tout (la page a pu s'ouvrir sur une scène par URL, sans contexte audio encore) */
  const ac0=LB.audio.ctx;if(!ac0)return; /* pas de contexte audio */
  const off=document.hidden||!LB.audio.sound;
  if(off&&MUS.ctx===ac0&&MUS.cur===null)return; /* sortie rapide : déjà en silence (onglet masqué ou son coupé) ; la bascule vers le silence se fait une fois par le chemin normal, la reprise repart de zéro comme avant */
  try{
    const k=off?null:musKind(),AC=ac0;
    if(MUS.ctx!==AC){
      MUS.ctx=AC;MUS.cur=null;MUS.key=null;MUS.tr=null;
      MUS.bus={};   /* fichiers déjà mixés : ni compresseur ni écho */
      ['menu','game','rise','finale','space'].forEach(n=>{const g=AC.createGain();g.gain.value=0;g.connect(LB.audio.mus);MUS.bus[n]=g});
    }
    const f=k==='menu'||k==='space'?MFILE[k]:k==='game'?MFILE[musLvl()]:null,key=f?f.n:k;
    if(k!==MUS.cur||key!==MUS.key){
      const now=AC.currentTime,prev=MUS.tr;
      if(k!==MUS.cur)for(const n in MUS.bus){const g=MUS.bus[n].gain,on=n===k||(n==='rise'&&k==='game');g.cancelScheduledValues(now);if(n==='finale'&&on)g.setValueAtTime(MVOL[n],now);else g.setTargetAtTime(on?MVOL[n]:0,now,on?.35:.12)}   /* le final attaque sur la foudre : pas de fondu d'entrée */
      musEnd(prev,now,k?MT.fade:MT.cut);MUS.tr=null;
      if(f||k==='finale'){const g=AC.createGain();g.connect(MUS.bus[k]);if(prev&&f){g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(1,now+MT.fade)}MUS.tr={g,hs:[]}}
      MUS.cur=k;MUS.key=key;MUS.t=now+MT.delay;MUS.n=0;
      if(k==='finale')MUS.t=now+.05-(R.fin?R.fin.t:0);   /* instant 0 du final sur l'horloge audio */
    }
    if(!k)return;
    const now=AC.currentTime;
    if(k==='finale'){ /* n : fichiers déjà partis ou passés ; pas encore décodé : on réessaie au prochain passage */
      while(MUS.n<MFIN.length){const [n,i]=MFIN[MUS.n],t=MUS.t+FIN[i];
        if(t>=now-.1){const h=LB.audio.play(n,{bus:MUS.tr.g,when:t});if(!h)break;MUS.tr.hs.push(h)}
        MUS.n++}
      return}
    /* menu, combat, plan large : un tour de fichier par période ; fichier pas encore décodé (play renvoie null) : on réessaie au prochain passage */
    if(MUS.tr){const q={g:MUS.tr.g,hs:MUS.tr.hs,t:MUS.t,n:MUS.n};   /* outil commun (LB.audio.tours) : un tour de fichier par période */
      LB.audio.tours(q,f.n,f.P,MT.ahead);MUS.t=q.t;MUS.n=q.n;if(!MUS.n&&MUS.t<now+MT.ahead)MUS.t=now+MT.delay}
    if(k==='game'&&R&&R.healed){ /* montées des rages : une fois chacune par combat */
      const monte=(c,i)=>{if(MUS[c]!==R){MUS[c]=R;LB.audio.play('musique-montee',{bus:MUS.bus.rise,when:now+.02+RISE[i]-RISE.choc})}};
      monte('hR','cri');if(R.u5)monte('uR','rage');if(R.u55)monte('vR','derniere');
    }
  }catch(e){}
}
setInterval(musTick,90);
