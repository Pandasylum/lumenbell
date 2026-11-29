/* ---------- musique : menu, combat, intro et outro = fichiers (sounds/musique-*.mp3, LB.audio.play) ; finale et plan large = synthèse en direct ----------
   Boucles : chaque fichier contient un tour + 3 s de queue ; on ne boucle pas (pas de loop), on programme le tour suivant à la période exacte, la queue se superpose au tour suivant.
   Décision : docs/decisions/2026-11-28-son-musique-c1.md. Le code synthétique restant sert au final (finaleScore), au plan large (spaceStep) et aux montées des rages. */
const mtof=m=>440*Math.pow(2,(m-69)/12);
function mVoice(c,dst,t,f,d,type,v,o){
  o=o||{};
  const os=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter(),a=o.a||.01;
  os.type=type;os.frequency.setValueAtTime(f,t);
  if(o.slide)os.frequency.exponentialRampToValueAtTime(Math.max(20,f+o.slide),t+d);
  if(o.det)os.detune.value=o.det;
  fl.type='lowpass';fl.frequency.value=o.lp||2000;
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);
  g.gain.setValueAtTime(v,t+Math.max(a,d*(o.sus||0)));g.gain.exponentialRampToValueAtTime(.0001,t+d);
  os.connect(fl);fl.connect(g);g.connect(dst);os.start(t);os.stop(t+d+.05);
}
/* Chœur synthétique : dents de scie désaccordées passées dans des filtres de voyelle (« aah » / « ooh »), avec vibrato. */
function mChoir(c,dst,t,f,d,v,vowel){
  const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.7,d*.4));g.gain.setValueAtTime(v,t+d*.72);g.gain.exponentialRampToValueAtTime(.0001,t+d);g.connect(dst);
  const fm=vowel==='o'?[[330,1],[820,.45]]:[[720,1],[1150,.6],[2600,.14]];
  (vowel==='a'?[-8,8]:[-10,0,10]).forEach(dt=>{
    const os=c.createOscillator(),lfo=c.createOscillator(),lg=c.createGain();
    os.type='sawtooth';os.frequency.value=f;os.detune.value=dt;
    lfo.frequency.value=5+Math.random();lg.gain.value=f*.008;lfo.connect(lg);lg.connect(os.frequency);
    fm.forEach(([ff,q])=>{const bp=c.createBiquadFilter(),og=c.createGain();bp.type='bandpass';bp.frequency.value=ff;bp.Q.value=5;og.gain.value=q;os.connect(bp);bp.connect(og);og.connect(g)});
    os.start(t);os.stop(t+d+.05);lfo.start(t);lfo.stop(t+d+.05);
  });
}
function mNoise(c,dst,t,d,v,f0,f1){
  const src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
  src.buffer=LB.audio.noiseBuf(1);src.loop=true;f.type='bandpass';f.Q.value=.8;
  f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  src.connect(f);f.connect(g);g.connect(dst);src.start(t);src.stop(t+d+.05);
}
function mDrum(c,dst,t,big){
  mVoice(c,dst,t,big?78:100,big?.55:.3,'sine',big?.36:.2,{slide:-48,lp:400});
  mNoise(c,dst,t,big?.3:.18,big?.2:.1,big?700:900,big?90:140);
}
/* Finale (phase III) : la foudre, les ailes brisées, le coup ultime, le Colosse terrassé puis pétrifié par la lumière du fanal. Mêmes sons qu'avant, calés sur FIN (secondes) :
   la cinématique du 28/11 garde l'ordre des événements de l'ancienne, avec de nouveaux instants (la partition suit FIN, jamais des secondes en dur). */
function finaleScore(c,dst,t0,now){
  const ev=(t,fn)=>{if(t0+t>=now-.02)fn(t0+t)};
  const big=(t)=>ev(t,x=>mDrum(c,dst,x,true)),sm=(t)=>ev(t,x=>mDrum(c,dst,x,false));
  const [C0,C1]=FIN.coupe,CH=FIN.charge,CP=FIN.coup,CU=FIN.chute;
  /* montée : bourdon, cordes qui enflent, roulement de timbales jusqu'à la foudre */
  ev(0,x=>{mVoice(c,dst,x,mtof(26),5,'sawtooth',.06,{a:1.2,lp:200,sus:.8});[50,57,62].forEach(n=>[-9,9].forEach(dt=>mVoice(c,dst,x,mtof(n),1.9,'sawtooth',.014,{a:1.6,lp:900,det:dt,sus:.9})))});
  [0,.5,.9,1.2,1.5].forEach(sm);
  /* la cloche sonne, puis la foudre frappe */
  ev(FIN.cloche,x=>[62,69,74].forEach(n=>[-7,7].forEach(dt=>mVoice(c,dst,x,mtof(n),1.2,'triangle',.02,{a:.05,lp:1800,det:dt,sus:.6}))));
  big(FIN.foudre);ev(FIN.foudre,x=>{mNoise(c,dst,x,.5,.18,3000,300);mVoice(c,dst,x,mtof(38),.9,'sine',.12,{slide:-14,lp:260,a:.02})});
  [FIN.genou,FIN.jet].forEach(sm);
  /* les deux ailes brisées (un tir de lanterne chacune) */
  [C0,C1].forEach(t=>{big(t);ev(t,x=>[50,53,57].forEach(n=>mVoice(c,dst,x,mtof(n+12),.9,'sawtooth',.04,{lp:1500,a:.01})))});
  ev(FIN.foudre+.05,x=>[50,57,62].forEach(n=>[-9,9].forEach(dt=>mVoice(c,dst,x,mtof(n),2.0,'sawtooth',.014,{a:1.4,lp:900,det:dt,sus:.9}))));
  [C0+.3,C0+.45].forEach(sm);
  /* la charge */
  ev(CH,x=>mVoice(c,dst,x,150,.95,'sawtooth',.05,{slide:480,lp:2600,a:.3,sus:.8}));
  [0,.15,.3,.4,.5,.58].forEach(d=>sm(CH+d));
  /* le coup fatal */
  big(CP);big(CP);
  ev(CP,x=>{mNoise(c,dst,x,1.3,.25,3000,200);[38,45,50,54,57].forEach(n=>mVoice(c,dst,x,mtof(n+12),2.6,'sawtooth',.036,{lp:2000,a:.02}));mVoice(c,dst,x,mtof(26),3,'sine',.16,{lp:200,a:.02})});
  [.35,.75,1.15].forEach(d=>sm(CP+d));
  ev(CP+.2,x=>[50,53,57].forEach(n=>[-8,8].forEach(dt=>mVoice(c,dst,x,mtof(n),2.4,'sawtooth',.012,{a:.9,lp:900,det:dt,sus:.9}))));
  /* l'effondrement, puis l'élégie */
  big(CU);ev(CU,x=>mVoice(c,dst,x,mtof(38),1.6,'sine',.15,{slide:-22,lp:200,a:.02}));
  ev(CU,x=>[58,62,65].forEach(n=>[-7,7].forEach(dt=>mVoice(c,dst,x,mtof(n),3.3,'sawtooth',.01,{a:.9,lp:800,det:dt,sus:.9}))));
  [[CU+.3,74,1.3],[CU+1.3,72,1.2],[CU+2.1,69,1.3],[FIN.pierre,62,3]].forEach(([t,m,d])=>ev(t,x=>mVoice(c,dst,x,mtof(m),d,'triangle',.045,{a:.12,lp:1300,sus:.4})));
  [CU+.6,CU+1.7,CU+2.9].forEach(t=>ev(t,x=>mVoice(c,dst,x,52,1,'sine',.1,{slide:-18,lp:200})));
  ev(FIN.pierre,x=>{[50,53,57].forEach(n=>[-6,6].forEach(dt=>mVoice(c,dst,x,mtof(n),3.6,'sawtooth',.01,{a:.8,lp:700,det:dt,sus:.8})));mVoice(c,dst,x,mtof(26),3.6,'sine',.1,{a:.6,lp:200,sus:.7})});
}
/* Fin du chapitre (outro puis carte de fin) : paix et espoir. Ré majeur, boucle de 8 mesures (Ré · La · Si mineur · Sol · Ré · La · Sol · La),
   un thème qui monte doucement au piano, une harpe qui berce, une nappe de cordes et un chœur très doux, avec un écho. */
const MSP=[
  {r:38,t:[54,57,62],m:[66,69,74,0]},{r:33,t:[52,57,61],m:[73,0,69,71]},
  {r:35,t:[54,59,62],m:[71,74,73,71]},{r:31,t:[55,59,62],m:[67,71,74,0]},
  {r:38,t:[54,57,62],m:[69,74,76,74]},{r:33,t:[52,57,61],m:[73,0,76,73]},
  {r:31,t:[55,59,62],m:[74,71,67,71]},{r:33,t:[52,57,61],m:[69,0,73,0]}];
function spaceStep(c,dst,t,s){
  const ch=MSP[s%8],L=4;
  /* basse et nappe de cordes */
  mVoice(c,dst,t,mtof(ch.r),L*1.5,'sine',.09,{a:1,lp:300,sus:.7});
  mVoice(c,dst,t,mtof(ch.r+7),L*1.5,'sine',.035,{a:1.2,lp:300,sus:.7});
  ch.t.forEach(n=>[-5,5].forEach(dt=>mVoice(c,dst,t,mtof(n),L*1.6,'triangle',.013,{a:1.4,lp:700,det:dt,sus:.7})));
  /* chœur très doux, une mesure sur deux */
  if(s%2===0)ch.t.forEach((n,i)=>mChoir(c,dst,t,mtof(n-(i?0:0)),L*1.9,.05,'o'));
  /* houle douce : trois notes longues qui se relaient, sans attaque (pas de carillon) */
  [0,1,2].forEach((k,i)=>mVoice(c,dst,t+i*1.1,mtof(ch.t[k]-12),2.6,'triangle',.03,{a:.9,lp:500,sus:.5}));
  /* thème de violoncelle : il monte doucement, comme un espoir */
  ch.m.forEach((m,i)=>{if(!m)return;const tt=t+i;
    mVoice(c,dst,tt,mtof(m-12),1.9,'sawtooth',.03,{a:.18,lp:650,sus:.5});
    mVoice(c,dst,tt,mtof(m-12),1.9,'sine',.05,{a:.15,lp:700,sus:.5})});
}
/* Fichiers de musique : période d'un tour (secondes, exacte) par fichier. Le niveau (lvl) du combat : 1 phase I, 2 phase II, 3 début de la phase III,
   4 après le regain de vie, 5 puis 6 aux deux rages suivantes. Les niveaux sonores entre paliers sont déjà dans les fichiers (aucune atténuation ici). */
const MFILE={menu:{n:'musique-menu',P:29.090896},
  1:{n:'musique-p1',P:19.2},2:{n:'musique-p2',P:17.142857},3:{n:'musique-p3-1',P:15.483871},4:{n:'musique-p3-2',P:13.521127},5:{n:'musique-p3-3',P:12.8},6:{n:'musique-p3-4',P:12}};
/* volumes de départ de chaque bus (rise : montées des rages, synthétisées) ; fondus (s) : changement de piste, arrêt net (pause, onglet masqué, Musique coupée) */
const MVOL={menu:.45,game:.6,rise:.6,finale:.65,space:.45,cine:.7};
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
let sceneKey='';
function sceneTick(){
  try{
    const sc=sceneNow(),nx=sceneAhead(sc),k=sc+'>'+[].concat(nx).join();
    if(k!==sceneKey){sceneKey=k;LB.audio.scene(sc,nx)}
  }catch(e){}
}
/* lance cb quand la bande son nom est décodée (au plus max ms ; tout de suite si le fichier n'est pas dans la page : copie de test, groupe absent) */
function whenSound(grp,nom,cb,max){
  const t0=performance.now(),st=()=>LB.audio.packs()[grp];
  sceneHold=grp;sceneTick();
  (function w(){if(!st()||st()==='fail'||LB.audio.has(nom)||performance.now()-t0>max){try{cb()}finally{sceneHold=null}}else setTimeout(w,40)})();
}
const MUS={cur:null,key:null,tr:null,t:0,n:0,s:0,ctx:null,bus:{}};
function musKind(){
  const AC=LB.audio.ctx;
  if(!LB.audio.sound||!LB.audio.music||!AC||AC.state!=='running')return null;
  if(CINE.playing()||OUTRO.playing())return null;   /* l'intro et l'outro portent toute leur bande son */
  if(!menuEl.hidden)return 'menu';
  if(paused)return null;
  if(R&&R.mode==='finale')return R.fin.t>=FIN.large?'space':'finale';   /* le plan large reprend le thème de la fin (la partition du final s'est tue) */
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
      const cp=AC.createDynamicsCompressor();cp.connect(LB.audio.mus);
      MUS.bus={};
      ['rise','finale','space'].forEach(n=>{const g=AC.createGain();g.gain.value=0;g.connect(cp);MUS.bus[n]=g});
      ['menu','game'].forEach(n=>{const g=AC.createGain();g.gain.value=0;g.connect(LB.audio.mus);MUS.bus[n]=g}); /* fichiers déjà mixés : ni compresseur ni écho */
      {const sg=MUS.bus.space,d=AC.createDelay(1),fb=AC.createGain(),lp=AC.createBiquadFilter(); /* écho doux pour l'espace */
       d.delayTime.value=.6;fb.gain.value=.22;lp.type='lowpass';lp.frequency.value=800;sg.connect(d);d.connect(lp);lp.connect(fb);fb.connect(d);lp.connect(cp)}
    }
    const f=k==='menu'?MFILE.menu:k==='game'?MFILE[musLvl()]:null,key=f?f.n:k;
    if(k!==MUS.cur||key!==MUS.key){
      const now=AC.currentTime,prev=MUS.tr;
      if(k!==MUS.cur)for(const n in MUS.bus){const g=MUS.bus[n].gain,on=n===k||(n==='rise'&&k==='game');g.cancelScheduledValues(now);g.setTargetAtTime(on?MVOL[n]:0,now,on?.35:.12)}
      musEnd(prev,now,k?MT.fade:MT.cut);MUS.tr=null;
      if(f){const g=AC.createGain();g.connect(MUS.bus[k]);if(prev){g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(1,now+MT.fade)}MUS.tr={g,hs:[]}}
      MUS.cur=k;MUS.key=key;MUS.t=now+MT.delay;MUS.n=0;MUS.s=0;
      if(k==='finale')finaleScore(AC,MUS.bus.finale,now+.05-(R.fin?R.fin.t:0),now);
    }
    if(!k)return;
    const now=AC.currentTime;
    if(k==='finale')return;
    if(k==='space'){while(MUS.t<now+MT.ahead){spaceStep(AC,MUS.bus.space,MUS.t,MUS.s);MUS.t+=4;MUS.s++}return}
    /* menu et combat : un tour de fichier par période ; fichier pas encore décodé (play renvoie null) : on réessaie au prochain passage */
    while(MUS.tr&&MUS.t<now+MT.ahead){
      const h=LB.audio.play(f.n,{bus:MUS.tr.g,when:MUS.t});
      if(!h){if(!MUS.n)MUS.t=now+MT.delay;break}
      MUS.tr.hs.push(h);if(MUS.tr.hs.length>3)MUS.tr.hs.shift();MUS.n++;MUS.t+=f.P;
    }
    if(k==='game'){ /* montées des rages (synthétisées) */
      const bd=MUS.bus.rise;
      if(R&&R.healed&&MUS.hR!==R){MUS.hR=R; /* le cri d'agonie : montée et gros coups */
        mVoice(AC,bd,now+.02,120,1.3,'sawtooth',.05,{slide:620,lp:2200,a:.4,sus:.8});mDrum(AC,bd,now+1.2,true);mDrum(AC,bd,now+1.2,true);mNoise(AC,bd,now+1.2,1,.18,2500,200)}
      if(R&&R.healed&&R.u5&&MUS.uR!==R){MUS.uR=R;
        mVoice(AC,bd,now+.02,100,1.4,'sawtooth',.05,{slide:700,lp:2200,a:.4,sus:.8});mDrum(AC,bd,now+1.3,true);mDrum(AC,bd,now+1.3,true);mNoise(AC,bd,now+1.3,1.2,.2,2500,200)}
      if(R&&R.healed&&R.u55&&MUS.vR!==R){MUS.vR=R; /* dernière rage : montée finale, tambours et choc */
        mVoice(AC,bd,now+.02,110,1.6,'sawtooth',.055,{slide:900,lp:2600,a:.5,sus:.8});for(let i=0;i<4;i++)mDrum(AC,bd,now+.9+i*.14,i>1);mDrum(AC,bd,now+1.5,true);mNoise(AC,bd,now+1.5,1.5,.22,3000,200)}
    }
  }catch(e){}
}
setInterval(musTick,90);
