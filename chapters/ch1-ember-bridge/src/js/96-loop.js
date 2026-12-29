/* Chapitre II : verrouillé tant que la vraie fin n'a pas été vue (mémorisé dans le navigateur, quand c'est possible) */
function trialOpen(){return TRIAL_OPEN||endSeen()} /* TRIAL_OPEN : 02-core.js */
/* Épreuve du feu (records sous Normal et Difficile, verrou), « ▶ Outro » et chapitre suivant : LB.menu.update (CHAPTER.best, trialOpen, endSeen) */
try{document.querySelector('#menu [data-diff=normal]').focus({preventScroll:true})}catch(e){}   /* démarrage direct : focus sur « Normal », posé en dernier */
let last=performance.now(),menuDrawn=false;
function frame(now){
  const film=LB.cine.active();LB.mem.enter(film&&!(R&&R.outro&&LB.cine.dessous()&&!LB.cine.dessous().i)?CINE.playing()?'intro':'cine':!menuEl.hidden?'menu':R?'p3':Q?'p2':'p1');   /* écran courant pour LB.mem : les calques d'une autre phase sont libérés, refaits au prochain accès */
  perfWatch(now-last);const dt=Math.min(.05,(now-last)/1000);last=now;
  if(RUN.on&&!paused&&el.ov.hidden&&menuEl.hidden){const S=R||Q||G;if(S&&S.mode==='play'&&!(S===R&&R.boss.s==='heal'&&R.boss.t>VT.chrono)){RUN.t+=dt;RUN.pt[R?2:Q?1:0]+=dt}}
  const drawOk=(!film||!!(R&&LB.cine.dessous()))&&(menuEl.hidden||!menuDrawn)&&!LB.still.skip(paused&&!pauseEl.hidden&&menuEl.hidden,now); /* pause affichée : scène figée (LB.still) ; film : il couvre l'arène, sauf pendant un raccord (LB.cine.dessous) */menuDrawn=!menuEl.hidden; /* menu ouvert : une seule image, puis la scène (en pause, donc figée) reste telle quelle sous le voile */
  if(R){if(!paused)rStep(dt);if(drawOk)renderR()}else if(Q){if(!paused)qStep(dt);if(drawOk)renderQ()}else{if(!paused)step(dt);if(drawOk)render()}
}
LB.loop.add(frame);
})();
