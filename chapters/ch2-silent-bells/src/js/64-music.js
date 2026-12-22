/* ---------- musique et ambiances (fichiers : vrais instruments, enregistrements), effets par leur nom ---------- */
const MUSIC=(()=>{
  let ac=null,cur=null,bedG=null,bedH=null,bedId=null,bedTimer=null,timer=null,tierSrc=null;
  const init=()=>!!(ac=LB.audio.ensure());   /* le contexte de la série (LB.audio) */
  /* ---------- musiques en fichiers, comme le C1 : jamais de synthèse ----------
     MFILE2 : par thème, fichier et période exacte d'un tour (s ; le fichier a 3 s de queue en plus) ; thème 3 = les 4 paliers de la phase III (124 / 142 / 150 / 160 BPM, mêmes que le C1) :
     forme I, naissance de la forme II, après la rage 1, après la rage 2 (MUSIC.tierSrc). MVOL2 : volume de chaque bus de fichier. MT2 : avance de programmation,
     fondu entre deux pistes, délai de départ, attente maximale de la bande-son d'une cinématique. Décision : docs/decisions/2026-12-22-c2-musiques.md */
  const MFILE2={4:{n:'musique-menu',P:64},2:{n:'musique-p1',P:38.4},1:{n:'musique-p2',P:34.285714},
    3:[{n:'musique-p3-1',P:30.967742},{n:'musique-p3-2',P:27.042254},{n:'musique-p3-3',P:25.6},{n:'musique-p3-4',P:24}]};
  const MVOL2={theme:.6,menu:.45,score:.7},MT2={ahead:.6,fade:.25,fin:.6,delay:.08,wait:3000,late:.15};
  const mfOf=(id,lv)=>{const f=MFILE2[id];return Array.isArray(f)?f[Math.min(lv|0,f.length-1)]:f};
  let ftr=null,flv=0,rise=0,score=null;   /* piste de fichier en cours {g, hs, t, n, f, t0} ; palier de fichier ; dernier palier annoncé par une montée ; bande-son d'une cinématique {h, iv} */
  function fEnd(tr,fade){if(!tr)return;const now=ac.currentTime,g=tr.g.gain;g.cancelScheduledValues(now);g.setTargetAtTime(0,now,Math.max(.005,fade/4));tr.hs.forEach(h=>h.stop(now+fade));setTimeout(()=>{try{tr.g.disconnect()}catch(e){}},fade*1000+400)}
  function fStart(f,vol,xfade){const now=ac.currentTime,g=ac.createGain();g.connect(LB.audio.mus);
    if(xfade){g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol,now+MT2.fade)}else g.gain.value=vol;
    return {g,hs:[],t:now+MT2.delay,n:0,f}}
  /* un tour de fichier par période ; pas encore décodé : nouvel essai au passage suivant. Palier suivant pas encore décodé : la musique en cours continue, jamais de blanc */
  function fTick(){
    if(cur===3&&tierSrc){const n=Math.max(flv,tierSrc()|0),f=mfOf(3,n);
      if(n>rise){rise=n;LB.audio.play('musique-montee',{bus:LB.audio.mus,vol:MVOL2.theme})}   // la montée qui marque un nouveau palier
      if(n!==flv&&(LB.audio.has(f.n)||!ftr.n)){flv=n;if(f.n!==ftr.f.n){fEnd(ftr,MT2.fade);ftr=fStart(f,MVOL2.theme,true)}}}
    if(!LB.audio.tours(ftr,ftr.f.n,ftr.f.P,MT2.ahead)&&!ftr.n)ftr.t=ac.currentTime+MT2.delay}   // outil commun (LB.audio.tours, comme le C1)
  /* bande-son d'une cinématique (intro, outro) : un fichier joué une fois ; décodé en retard : il part à l'endroit de l'image ; fallback(), si donné, quand le fichier n'arrive pas */
  function scoreStop(){if(!score)return;clearInterval(score.iv);if(score.h)score.h.stop();score=null}
  function scorePlay(n,fallback){scoreStop();LB.scene.tais();if(!LB.audio.music||!init())return;
    const t0=performance.now(),sc={h:null,iv:0};score=sc;
    const go=()=>{if(score!==sc)return;const d=(performance.now()-t0)/1000,h=LB.audio.play(n,{bus:'mus',vol:MVOL2.score,from:d>MT2.late?d:0});if(h){sc.h=h;clearInterval(sc.iv);sc.iv=0}else if(performance.now()-t0>MT2.wait){clearInterval(sc.iv);sc.iv=0;score=null;fallback&&fallback()}};
    go();if(!sc.h&&score===sc)sc.iv=setInterval(go,60)}
  /* ambiances des cinématiques de phase (aucune musique) : une boucle enregistrée par boss, sur le bus des bruitages, comme l'ambiance du C3 ; id = S.phase
     (2 : la Voix, le vent qui gémit dans une porte ; 1 : l'Ancien, la cale d'un voilier qui craque ; 3 : le Phare, la tempête sur la côte). BED : volume, fondus (s) */
  const BEDS={2:'ambiance-voix',1:'ambiance-ancien',3:'ambiance-phare'},BED={vol:.3,in:1.5,out:.3};
  /* effet par son nom (SND_FX, 04-sfx.js) ; « hush » = vrai silence : l'ambiance se tait */
  function fx(name){if(name==='hush'){bedStop();return}if(LB.audio.sound&&init())sndFx(SND_FX['fx:'+name]?'fx:'+name:name)}
  /* pas encore décodée : nouvel essai toutes les 200 ms */
  function bedTry(){if(bedH||bedId==null||!init()||!LB.audio.has(BEDS[bedId]))return;const t=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(BED.vol,t+BED.in);
    bedH=LB.audio.play(BEDS[bedId],{bus:g,loop:true});if(!bedH)return;g.connect(LB.audio.sfx);bedG=g;clearInterval(bedTimer);bedTimer=null}
  function bed(id){if(!LB.audio.sound||bedId===id)return;bedStop();bedId=id;bedTimer=setInterval(bedTry,200);bedTry()}
  function bedStop(){scoreStop();clearInterval(bedTimer);bedTimer=null;bedId=null;if(!bedH)return;const g=bedG;bedH.stop(ac.currentTime,BED.out);bedH=bedG=null;setTimeout(()=>{try{g.disconnect()}catch(e){}},BED.out*7000+400)}
  function stop(){flv=rise=0;if(!ac)return;clearInterval(timer);timer=null;cur=null;if(ftr){fEnd(ftr,MT2.fade);ftr=null}}
  /* fadeStop(sec): the theme fades out smoothly, then stops (immediate stop if nothing plays) */
  function fadeStop(sec){if(!ac||cur==null){stop();return}clearInterval(timer);timer=null;const keep=cur;if(ftr){fEnd(ftr,sec);ftr=null}setTimeout(()=>{if(cur===keep&&timer===null)stop()},sec*1000+100)}
  function play(id){if(!LB.audio.music){stop();bedStop();return}if(!init())return;stop();bedStop();
    LB.scene.tais();cur=id;if(id===3&&tierSrc)flv=rise=tierSrc()|0;ftr=fStart(mfOf(id,flv),id===4?MVOL2.menu:MVOL2.theme,false);timer=setInterval(fTick,100);fTick()}
  return{play,stop,fadeStop,fin:()=>fadeStop(MT2.fin),score:scorePlay,get scoring(){return !!score},get file(){return ftr?ftr.f.n:null},tierSrc(f){tierSrc=f},get palier(){return tierSrc?(tierSrc()|0)+1:1},fx,bed,bedStop,setMus(v){if(!v){stop();scoreStop()}},get cur(){return cur},get bedId(){return bedId}};
})();
/* Scènes sonores (comme le C1, 64-music.js) : chaque scène ne décode que ses groupes (clé « groupe » de chapter.json : menu, intro, phase1 = la Voix, phase2 = l'Ancien,
   phase3 = le Phare, palier1 à palier4 = ses musiques, outro ; « commun » toujours gardé) ; la suite est chargée en avance. Une musique décodée pèse 11,5 Mo par minute :
   en phase III, seuls le palier en cours et le suivant sont décodés (LB.audio.paliers). */
const SCENE2_NEXT={intro:'phase1',phase1:'phase2',phase2:['phase3','palier1'],outro:'menu'};
function scene2Game(){
  const ph='phase'+gpOf(S.phase);if(ph!=='phase3')return[ph,SCENE2_NEXT[ph]];
  if(S.mode==='won')return[ph,['menu']];   // carte de victoire : le thème du menu
  if(S.mode==='ko'||S.mode==='cine'&&S.cine&&S.cine.k==='out'||S.mode==='card'&&S.still===3)return[ph,['outro']];
  return LB.audio.paliers(MUSIC.palier,4,{scene:ph,fin:'outro'})}
function scene2Tick(){
  try{
    const sc=!$('menu').hidden?(PRO.playing()?'intro':EPI.playing()?'outro':'menu'):S.mode==='prologue'?'intro':S.mode==='epilogue'?'outro':S.phase?'jeu':'menu';
    if(sc==='jeu')LB.audio.sceneIf(...scene2Game());
    else LB.audio.sceneIf(sc,sc==='menu'?[...(S.phase&&(S.mode==='play'||S.mode==='card')?[].concat(scene2Game()[0]):[]),PRO.seen()?'phase1':'intro']:SCENE2_NEXT[sc]);   // depuis le menu : la partie reprenable et le début du jeu
  }catch(e){}
}
setInterval(scene2Tick,250);
