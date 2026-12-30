/* ---------- main loop ---------- */
let lastT=performance.now();
function loop(now){
  LB.quality.watch(now-lastT,S.paused||!$('menu').hidden);
  const dt=Math.min(.05,(now-lastT)/1000);lastT=now;rt+=dt;
  humStep();   // the hum of the dome follows the dome, also over the menu or a pause (then it is stopped)
  if(!$('menu').hidden){LB.still.reset();return}
  if(!S.paused&&['play','ko','dead','cine','prologue','epilogue'].includes(S.mode))gt+=dt;
  ctx=ctxMain;SC=SCm;
  update(dt);gameUpdate(dt);if(!LB.still.skip(S.paused&&S.mode==='play',now))draw();wardRing();   /* pause affichée : scène figée (LB.still, shared/js/10-loop.js) */
}
/* the menu of the series (LB.menu, shared/js/28-ui.js) around this chapter's scene (page/body.html): sea spray, ▶ Intro, ▶ Outro
   (after the true ending), fullscreen, languages, difficulties, Trial by Water; no start screen any more (the chapter starts directly; the
   sound and starts the menu music). The spray draws Math.random here, where the old particles did. */
LB.menu.mount(CHAPTER,{
  onChoix:n=>{if(n<2)LB.prep.arrete();else phaseQuiVient(ORDER[n-1],LB.PREP_T.choix)},onDiff:(dk,n)=>{ensureAudio();LB.help.use(DIFFS[dk],dk);if(n>1)startAt(dk,n);else startRun(dk)},
  onResume:()=>{hideMenu();MUSIC.stop();if(S.mode==='play')setPause(false);else if(S.mode==='card'&&lastCard)showCard(lastCard)},
  onIntro:()=>{ensureAudio();LB.fondTexte.vers($('stage'),PRO,replayPrologue)},onOutro:()=>{ensureAudio();LB.fondTexte.vers($('stage'),EPI,replayEpilogue)},onLang:()=>applyLang(),
  onStart:()=>{if(!$('menu').hidden&&MUSIC.cur!==4)setTheme(4)},onSet:syncAudio});
LB.menu.show(false);try{document.querySelector('#menu [data-diff=normal]').focus({preventScroll:true})}catch(e){}
S.d=DIFFS.normal;S.phase=2;applyLang();LB.loop.add(loop);

})();
