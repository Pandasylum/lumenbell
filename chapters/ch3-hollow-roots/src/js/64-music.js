/* ---------- musique du Chapitre III « Hollow Roots » : fichiers, vrais instruments, cor anglais solo (docs/decisions/2026-12-22-c3-musiques.md) ----------
   Pulsation de la berceuse = 0,45 s (133,3 BPM), identique en Facile / Normal / Difficile et à tous les paliers : la mesure (6 pulsations) fait 2,7 s, la boucle 16 mesures = 43,2 s exactes
   (deux tours de 8 mesures ; le fichier a 3 s de queue en plus).
   Boucles : menu, p1 (les égarés), p2 (le chef aux ramures), p3 en 4 paliers (forme I, forme II, après la rage 1, après la rage 2 : mêmes moments qu'au C2) ; bandes-son jouées une fois : intro, outro.
   Groupes de sons (chapter.json) : une musique décodée pèse 11,5 Mo par minute, donc seuls le palier en cours et le suivant sont décodés (LB.audio.paliers, comme le C2). */
const MUSIC3=(()=>{
  const PER=43.2,NP=4;
  const P3N=[1,2,3,4].map(i=>({n:'musique-p3-'+i,P:PER}));
  const FILES={menu:{n:'musique-menu',P:PER},p1:{n:'musique-p1',P:PER},p2:{n:'musique-p2',P:PER},p3:P3N};
  const VOL={theme:.6,menu:.45,score:.7},MT={ahead:.6,fade:.25,delay:.08,wait:3000,out:.6,late:.15};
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
    const go=()=>{if(score!==sc)return;const d=(performance.now()-t0)/1000,h=LB.audio.play(n,{bus:'mus',vol:VOL.score,from:d>MT.late?d:0});   /* décodée en retard : elle part à l'endroit de l'image */
      if(h){sc.h=h;clearInterval(sc.iv);sc.iv=0}else if(performance.now()-t0>MT.wait){clearInterval(sc.iv);sc.iv=0}};
    go();if(!sc.h&&score===sc)sc.iv=setInterval(go,60)}
  /* ambiance du combat : boucle de 24 s par phase (enregistrement CC0, tools/son/cc0/), sur le bus des bruitages, bien sous la musique */
  let amb=null,ambK=null;const AMB={p1:'ambiance-p1',p2:'ambiance-p2',p3:'ambiance-p3'},AMB_VOL=.3;
  function ambStop(){if(amb){try{amb.stop()}catch(e){}}amb=null;ambK=null}
  function ambStep(w){if(!AMB[w]){if(amb)ambStop();return}
    if(amb&&ambK===w)return;ambStop();const h=LB.audio.play(AMB[w],{loop:true,vol:AMB_VOL});if(h){amb=h;ambK=w}}
  function stop(fade){scoreStop();if(tr){fEnd(tr,fade==null?MT.out:fade);tr=null}key=null;lv=0}
  function play(k){LB.scene.tais();stop(.3);if(!LB.audio.ensure())return;key=k;if(k==='intro'||k==='outro'){scorePlay('musique-'+k);return}
    if(k==='p3')lv=tierSrc();tr=fStart(file(k,lv),k==='menu'?VOL.menu:VOL.theme,false)}
  /* appelée toutes les 100 ms : tours de la piste, changement de palier de la P3 (fondu enchaîné), départ d'un fichier pas encore décodé ;
     palier suivant pas encore décodé : la musique en cours continue, jamais de blanc */
  function tick(){
    if(key==='p3'&&tierSrc&&tr){const n=Math.max(lv,Math.min(3,tierSrc()|0));const f=file('p3',n);if(n!==lv&&(LB.audio.has(f.n)||!tr.n)){lv=n;if(f.n!==tr.f.n){fEnd(tr,MT.fade);tr=fStart(f,VOL.theme,true)}}}
    if(!tr)return;const c=LB.audio.ctx;if(!c)return;
    if(tr.t<c.currentTime-.05)tr.t=c.currentTime+MT.delay;   /* musique coupée puis rallumée (réglage Musique) : pas de rattrapage de tours en retard */
    if(!LB.audio.tours(tr,tr.f.n,tr.f.P,MT.ahead)&&!tr.n)tr.t=c.currentTime+MT.delay}
  /* quelle musique pour l'écran en cours (cinématiques d'abord, puis menu, puis combat) ; null = silence (défaite, fin de phase) */
  function wantKey(){
    if(INTRO3.playing())return'intro';if(OUTRO3.playing())return'outro';
    if(!$('menu').hidden)return'menu';
    const m=S.mode;if(m==='play'||m==='intro'||(m==='card'&&S.introCard))return S.ph===3?'p3':S.ph===2?'p2':'p1';
    return m==='card'&&!S.cleared?'menu':null}   // la carte de victoire est muette
  /* entrée de combat (scène d'entrée et carte de texte d'entrée) : pas de musique, seulement l'ambiance de la phase */
  const entry=()=>{const m=S.mode;return m==='intro'||(m==='card'&&S.introCard)};
  /* groupes de sons du combat : [à jouer maintenant, à préparer] ; carte de fin de phase : le thème du menu ; défaite : le nouvel essai repart au palier 1 */
  const APRES={1:['phase2'],2:['phase3','palier1'],3:['outro']};
  function fight(){
    const ph=S.ph||1,sc='phase'+ph;
    if(S.mode==='card'&&S.cleared)return[['menu'],APRES[ph]];
    if(S.mode==='ko')return[[sc],ph===3?['menu','outro']:['menu']];
    if(ph!==3)return[[sc],APRES[ph]];
    return S.mode==='dead'?[[sc,'palier1'],[]]:LB.audio.paliers(tierSrc()+1,NP,{scene:sc,fin:'outro'})}
  /* groupes de l'écran en cours ; depuis le menu : la partie reprenable, sinon le début du jeu (l'intro tant qu'elle n'a pas été vue) */
  function groups(){
    if(INTRO3.playing())return[['intro'],['phase1']];if(OUTRO3.playing())return[['outro'],['menu']];
    if($('menu').hidden&&S.mode!=='menu')return fight();
    return[['menu'],S.paused&&S.mode==='play'?fight()[0]:[INTRO3.seen()?'phase1':'intro']]}
  function scenes(){
    try{const w=wantKey();LB.audio.sceneIf(...groups());
      const wm=w&&entry()?null:w;if(wm!==key){if(wm)play(wm);else stop()}ambStep(S.mode==='trans'&&$('menu').hidden?'p3':w)}catch(e){}}
  setInterval(tick,100);setInterval(scenes,250);
  return{play,stop,get cur(){return key},get file(){return tr?tr.f.n:null}};
})();
