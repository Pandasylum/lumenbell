/* ---------- musique du Chapitre III « Hollow Roots » : fichiers Earshot (tools/son/ch3/, docs/decisions/2026-12-07-son-c3-musique.md) ----------
   Pulsation de la berceuse = 0,45 s (133,3 BPM), identique en Facile / Normal / Difficile et à tous les paliers : la mesure (6 pulsations) fait 2,7 s, la boucle 8 mesures = 21,6 s exactes.
   Boucles : menu, p1 (les égarés), p2 (le chef aux ramures), p3 en 4 paliers cumulatifs (forme I, forme II, après la rage 1, après la rage 2 : mêmes moments qu'au C2, MUSIC3.tierSrc) ;
   bandes-son jouées une fois : intro, outro. Lecture et groupes comme le C2 : LB.audio.tours (un tour par période, programmé à l'avance), LB.audio.sceneIf (une scène ne décode que son dossier de sounds/).
   Seules P1, P2, menu, intro et outro sont reliées pour l'instant ; P3 attend son boss (changer wantKey). */
const MUSIC3=(()=>{
  const P3N=[1,2,3,4].map(i=>({n:'musique-p3-'+i,P:21.6}));
  const FILES={menu:{n:'musique-menu',P:21.6},p1:{n:'musique-p1',P:21.6},p2:{n:'musique-p2',P:21.6},p3:P3N};
  const VOL={theme:.6,menu:.45,score:.7},MT={ahead:.6,fade:.25,delay:.08,wait:3000,out:.6};
  const GRP={menu:'menu',p1:'phase1',p2:'phase2',p3:'phase3',intro:'intro',outro:'outro'};
  let tr=null,key=null,lv=0,score=null;
  /* palier de la musique de la phase III (0 à 3) : forme I, forme II, après la rage 1, après la rage 2 (en Facile et Normal : au dernier assaut) */
  let tierSrc=()=>S.ph!==3?0:(S.wd&&S.wd.ant)||(S.part===2&&S.finalDone)?3:S.wd&&S.wd.open?2:S.part===2?1:0;
  const file=(k,l)=>{const f=FILES[k];return Array.isArray(f)?f[Math.min(l|0,f.length-1)]:f};
  function fEnd(t,fade){if(!t)return;const c=LB.audio.ctx;if(!c)return;const now=c.currentTime,g=t.g.gain;g.cancelScheduledValues(now);g.setTargetAtTime(0,now,Math.max(.005,fade/4));
    t.hs.forEach(h=>{try{h.stop(now+fade)}catch(e){}});setTimeout(()=>{try{t.g.disconnect()}catch(e){}},fade*1000+400)}
  function fStart(f,vol,xf){const c=LB.audio.ctx,now=c.currentTime,g=c.createGain();g.connect(LB.audio.mus);
    if(xf){g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol,now+MT.fade)}else g.gain.value=vol;
    return{g,hs:[],t:now+MT.delay,n:0,f,t0:performance.now(),vol}}
  function scoreStop(){if(!score)return;clearInterval(score.iv);if(score.h)try{score.h.stop()}catch(e){}score=null}
  function scorePlay(n){scoreStop();if(!LB.audio.ensure())return;const t0=performance.now(),sc={h:null,iv:0};score=sc;
    const go=()=>{if(score!==sc)return;const h=LB.audio.play(n,{bus:'mus',vol:VOL.score});
      if(h){sc.h=h;clearInterval(sc.iv);sc.iv=0}else if(performance.now()-t0>MT.wait){clearInterval(sc.iv);sc.iv=0}};
    go();if(!sc.h&&score===sc)sc.iv=setInterval(go,60)}
  /* ambiance du combat : boucle de 24 s par phase (tools/son/ch3/amb3.py, faite des sons déjà présents), sur le bus des bruitages, bien sous la musique */
  let amb=null,ambK=null;const AMB={p1:'ambiance-p1',p2:'ambiance-p2',p3:'ambiance-p3'},AMB_VOL=.3;
  function ambStop(){if(amb){try{amb.stop()}catch(e){}}amb=null;ambK=null}
  function ambStep(w){if(!AMB[w]){if(amb)ambStop();return}
    if(amb&&ambK===w)return;ambStop();const h=LB.audio.play(AMB[w],{loop:true,vol:AMB_VOL});if(h){amb=h;ambK=w}}
  function stop(fade){scoreStop();if(tr){fEnd(tr,fade==null?MT.out:fade);tr=null}key=null;lv=0}
  function play(k){stop(.3);if(!LB.audio.ensure())return;key=k;if(k==='intro'||k==='outro'){scorePlay('musique-'+k);return}
    tr=fStart(file(k,0),k==='menu'?VOL.menu:VOL.theme,false)}
  /* appelée toutes les 100 ms : tours de la piste, changement de palier de la P3 (fondu enchaîné), départ d'un fichier pas encore décodé */
  function tick(){
    if(key==='p3'&&tierSrc&&tr){const n=Math.max(lv,Math.min(3,tierSrc()|0));if(n!==lv){lv=n;const f=file('p3',n);if(f.n!==tr.f.n){fEnd(tr,MT.fade);tr=fStart(f,VOL.theme,true)}}}
    if(!tr)return;const c=LB.audio.ctx;if(!c)return;
    if(tr.t<c.currentTime-.05)tr.t=c.currentTime+MT.delay;   /* musique coupée puis rallumée (réglage Musique) : pas de rattrapage de tours en retard */
    if(!LB.audio.tours(tr,tr.f.n,tr.f.P,MT.ahead)&&!tr.n)tr.t=c.currentTime+MT.delay}
  /* quelle musique pour l'écran en cours (cinématiques d'abord, puis menu, puis combat) ; null = silence (défaite, fin de phase) */
  function wantKey(){
    if(INTRO3.playing())return'intro';if(OUTRO3.playing())return'outro';
    if(!$('menu').hidden)return'menu';
    const m=S.mode;if(m==='play'||m==='intro'||(m==='card'&&S.introCard))return S.ph===3?'p3':S.ph===2?'p2':'p1';
    return m==='card'?'menu':null}
  /* entrée de combat (scène d'entrée et carte de texte d'entrée) : pas de musique, seulement l'ambiance de la phase */
  const entry=()=>{const m=S.mode;return m==='intro'||(m==='card'&&S.introCard)};
  const NEXT={intro:'phase1',phase1:'phase2',phase2:'phase3',phase3:'outro',outro:'menu'};
  function scenes(){
    try{const w=wantKey(),sc=GRP[w]||'menu';
      LB.audio.sceneIf(sc,sc==='menu'?['intro','phase1','outro']:NEXT[sc]||'menu');
      const wm=w&&entry()?null:w;if(wm!==key){if(wm)play(wm);else stop()}ambStep(w)}catch(e){}}
  setInterval(tick,100);setInterval(scenes,250);
  return{play,stop,tierSrc(f){tierSrc=f},get cur(){return key},get file(){return tr?tr.f.n:null}};
})();
