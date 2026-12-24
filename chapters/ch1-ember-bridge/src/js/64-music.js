/* ---------- musique : tout est en fichiers (sounds/musique-*.mp3, LB.audio.play), vrais instruments ; plus aucune synthèse ----------
   Boucles : chaque fichier contient une période + 3 s de queue ; on ne boucle pas (pas de loop), on programme le tour suivant à la période exacte, la queue se superpose au tour suivant.
   Décision : docs/decisions/2026-12-22-c1-musiques.md. Scripts et notes : dossier du projet, son/theme-c1/scripts. */
/* Fichiers de musique : période d'un tour (secondes, exacte) par fichier. Le niveau (lvl) du combat : 1 phase I, 2 phase II, 3 début de la phase III,
   4 après le regain de vie, 5 puis 6 aux deux rages suivantes. Les niveaux sonores entre paliers sont déjà dans les fichiers (aucune atténuation ici). */
const MFILE={menu:{n:'musique-menu',P:58.181818},space:{n:'musique-large',P:32},
  1:{n:'musique-p1',P:38.4},2:{n:'musique-p2',P:34.285714},3:{n:'musique-p3-1',P:30.967742},4:{n:'musique-p3-2',P:27.042254},5:{n:'musique-p3-3',P:25.6},6:{n:'musique-p3-4',P:24}};
/* Montée d'une rage : le choc du fichier tombe à RISE.choc s ; instant voulu du choc : cri d'agonie, première rage, dernière rage */
const RISE={choc:1.2,cri:1.2,rage:1.3,derniere:1.5};
/* volumes de départ de chaque bus (rise : montées des rages) ; fondus (s) : changement de piste, arrêt net (pause, onglet masqué, Musique coupée), fin (coup final, défaite,
   regain de vie). regen : silence du regain de vie (s), le palier suivant revient quand le Colosse se redresse. L'entrée en scène n'a pas de musique.
   Décision : docs/decisions/2026-12-22-transitions-son.md. */
const MVOL={menu:.45,game:.6,rise:.6,space:.7};
const MT={ahead:.6,fade:.25,cut:.02,fin:.6,regen:2.5,delay:.08};
const musLvl=()=>R?(R.healed?(R.u55?6:R.u5?5:4):3):Q?2:1;
/* Scènes sonores : chaque scène ne décode que ses groupes de sons (clé « groupe » de chapter.json ; « commun » toujours gardé) ; LB.audio.scene(en cours, en avance) charge en avance
   la suite et libère les tampons des autres (le fichier compressé reste). Une musique décodée pèse 11,5 Mo par minute : en phase III, seuls le palier en cours et le suivant sont décodés
   (groupes palier1 à palier4), puis « final » (glas, plan large) au dernier palier. Décisions : docs/decisions/2026-11-28-charger-par-scene.md, 2026-12-22-c1-musiques.md. */
const SCENE_NEXT={intro:['phase1'],phase1:['phase2'],phase2:['phase3','palier1'],outro:['menu']};   /* intro, outro : aucun son à elles, tout est dans la vidéo */
const PALIERS=4;
/* scène du jeu en cours (hors menu et cinématiques) */
function sceneGame(){
  if(R)return R.mode==='finale'||R.mode==='space'?'outro':'phase3';
  return Q?'phase2':'phase1';
}
function sceneNow(){
  if(CINE.playing())return 'intro';
  if(OUTRO.playing())return 'outro';
  if(!menuEl.hidden)return 'menu';
  return sceneGame();
}
/* groupes de la partie en cours : [à jouer maintenant, à préparer] ; après une défaite en phase III, le nouvel essai repart au palier 1 */
function gameGroups(){
  const sc=sceneGame();
  if(sc==='outro')return[['final'],[]];
  if(sc!=='phase3')return[[sc],SCENE_NEXT[sc]];
  const g=LB.audio.paliers(musLvl()-2,PALIERS,{scene:'phase3',fin:'final'});   // outil commun (12-audio.js), comme le C2
  return R.mode==='lost'?[g[0],['palier1']]:g;
}
/* groupes de la scène sc ; depuis le menu : la partie reprenable (si une est en cours) et le début du jeu */
function sceneGroups(sc){
  if(sc==='menu'){
    const S=R||Q||G,a=S&&(S.mode==='play'||S.mode==='intro')?gameGroups()[0]:[];
    return[['menu'],[...a,'phase1']];
  }
  return CINE.playing()||OUTRO.playing()?[[sc],SCENE_NEXT[sc]]:gameGroups();
}
function sceneTick(){
  const sc=sceneNow();try{LB.audio.sceneIf(...sceneGroups(sc))}catch(e){}   /* outil commun : scene() seulement au changement */
  FILMS.suite(sc);
}
const MUS={cur:null,key:null,f:null,tr:null,t:0,n:0,ctx:null,bus:{}};
function musKind(){
  const AC=LB.audio.ctx;
  if(!LB.audio.sound||!LB.audio.music||!AC||AC.state!=='running')return null;
  if(CINE.playing()||OUTRO.playing())return null;   /* l'intro et l'outro portent toute leur bande son, dans la vidéo */
  if(!menuEl.hidden)return 'menu';
  if(paused)return null;
  if(R&&R.mode==='finale')return R.fin.t>=FIN.large?'space':null;   /* la musique du final est dans la vidéo (p3out) ; elle s'est tue au plan large, qui reprend le thème de la fin */
  if(R&&R.mode==='space')return 'space';
  const S=R||Q||G;
  if(R&&R.boss.s==='heal'&&R.boss.t<MT.regen)return null;
  return S&&S.mode==='play'&&el.ov.hidden?'game':null;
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
  if(musKind())LB.scene.tais();   /* le combat, le menu ou le final chantent : la musique de scène s'efface */
  const ac0=LB.audio.ctx;if(!ac0)return; /* pas de contexte audio */
  const off=document.hidden||!LB.audio.sound;
  if(off&&MUS.ctx===ac0&&MUS.cur===null)return; /* sortie rapide : déjà en silence (onglet masqué ou son coupé) ; la bascule vers le silence se fait une fois par le chemin normal, la reprise repart de zéro comme avant */
  try{
    const k=off?null:musKind(),AC=ac0;
    if(MUS.ctx!==AC){
      MUS.ctx=AC;MUS.cur=null;MUS.key=null;MUS.tr=null;
      MUS.bus={};   /* fichiers déjà mixés : ni compresseur ni écho */
      ['menu','game','rise','space'].forEach(n=>{const g=AC.createGain();g.gain.value=0;g.connect(LB.audio.mus);MUS.bus[n]=g});
    }
    let f=k==='menu'||k==='space'?MFILE[k]:k==='game'?MFILE[musLvl()]:null;
    /* palier suivant pas encore décodé : la musique en cours continue, jamais de blanc */
    if(f&&k===MUS.cur&&MUS.f&&MUS.n&&f!==MUS.f&&!LB.audio.has(f.n))f=MUS.f;
    const key=f?f.n:k;
    if(k!==MUS.cur||key!==MUS.key){
      const now=AC.currentTime,prev=MUS.tr;
      const doux=!k&&!off&&!paused&&menuEl.hidden&&!CINE.playing()&&!OUTRO.playing();   /* le combat se tait de lui-même : fondu, pas de coupure sèche */
      if(k!==MUS.cur)for(const n in MUS.bus){const g=MUS.bus[n].gain,on=n===k||(n==='rise'&&k==='game');g.cancelScheduledValues(now);g.setTargetAtTime(on?MVOL[n]:0,now,on?.35:doux?MT.fin/4:.12)}
      musEnd(prev,now,k?MT.fade:doux?MT.fin:MT.cut);MUS.tr=null;
      if(f){const g=AC.createGain();g.connect(MUS.bus[k]);if(prev){g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(1,now+MT.fade)}MUS.tr={g,hs:[]}}
      MUS.cur=k;MUS.key=key;MUS.f=f;MUS.t=now+MT.delay;MUS.n=0;
    }
    if(!k)return;
    const now=AC.currentTime;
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
