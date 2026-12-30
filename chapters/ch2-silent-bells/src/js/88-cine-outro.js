/* ---------- Epilogue (chapters/ch2-silent-bells/CH2-SPEC.md, outro) ---------- */
/* outro in the series frame (LB.cine), carton durations in CINE_D.outro (6 to 7 s, as in Chapter I). Cartons 1 to 4 have one
   shot each: 1 morning, the Lighthouse mute; 2 close-up of the bell, the word CROWN revealed by the light; 3 the valley
   of Chapter I, the earth trembling, one tower going dark; 4 the forest, the Spire's light failing. Carton 5 announces the next
   chapter (LB.nextCard) over a barely guessed stag's head: its caption is tinted with Chapter III's colour (CH_COL[3]).
   Times inside a shot are counted from the shot's start (EPI_SHOTS). */
const ECAP_TXT=()=>[_('In the morning, the Drowned Lighthouse is still standing, silent. Its bell will never ring again.','Au matin, le Phare Noyé se dresse encore, muet. Sa cloche ne résonnera plus.'),
  _('A single word is carved on it: Crown.','Sur celle-ci, un seul mot est gravé : Couronne.'),
  _('And this time, the ground has not stopped trembling.',"Et cette fois, la terre n'a pas cessé de trembler."),
  _("Deep in the forest, the light of a Spire is fading.","Au cœur de la forêt, la lumière d'une Flèche faiblit."),
  _('Chapter III · Hollow Roots. To be continued.','Chapitre III · Hollow Roots. À suivre.')];
const EPI_SHOTS=CINE_D.outro.slice(0,3).reduce((a,d)=>(a.push(a[a.length-1]+d),a),[0]);   // starts of shots 1 to 4
const EPI_TITLE=EPI_SHOTS[3]+CINE_D.outro[3];   // carton 5 (next chapter)
/* the valley's tower goes dark at EPI_DARK (carton 3); the shots themselves are drawn by CDA.outro (82-cine-da.js, 83-cine-plans-outro.js) */
const EPI_DARK=EPI_SHOTS[2]+1.3;
const EFXL=[[.4,'tideFar'],[EPI_SHOTS[1],'glints'],[EPI_SHOTS[2],'rumble'],[EPI_SHOTS[2]+.6,'rumble'],[EPI_DARK,'crackRun'],[EPI_DARK,'plant'],[EPI_DARK+.1,'crackedBell'],[EPI_SHOTS[2]+2.1,'rumble'],[EPI_SHOTS[2]+2.1,'plant'],[EPI_SHOTS[2]+2.2,'chunk'],[EPI_SHOTS[3],'glints'],[EPI_SHOTS[3]+2.3,'heart'],[EPI_TITLE+.6,'sting']];
/* le sol tremble (carton 3) : tremblement qui monte dès le début du plan, plus une secousse à chaque coup (la tour qui s'éteint, puis le choc final du plan) ; la scène bouge, aucun repère ajouté */
const EPI_QUAKE={base:3,ramp:1.2,hits:[[EPI_DARK,10],[EPI_SHOTS[2]+2.1,9],[EPI_SHOTS[3]+2.3,6]],decay:.7};
function epiQuake(t){let a=0;if(t>=EPI_SHOTS[2]&&t<EPI_SHOTS[3])a=EPI_QUAKE.base*Math.min(1,(t-EPI_SHOTS[2])/EPI_QUAKE.ramp);for(const h of EPI_QUAKE.hits){const q=t-h[0];if(q>=0&&q<EPI_QUAKE.decay)a=Math.max(a,h[1]*(1-q/EPI_QUAKE.decay))}return a}
function drawEpilogue(t){
  const shot=t<EPI_TITLE?EPI_SHOTS.filter(s=>t>=s).length-1:4;   // carton 5 (next chapter): LB.nextCard over the forest-green card of the mock-up
  const qa=LB.access.get('shake')?epiQuake(t):0;ctx.save();if(qa>0)ctx.translate(Math.sin(t*61)*qa,Math.cos(t*47)*qa*.8);
  CDA.outro(shot,t-(shot<4?EPI_SHOTS[shot]:EPI_TITLE));ctx.restore();
  ctx.save();ctx.globalCompositeOperation='lighter';for(const p of S.parts||[]){const q=gt-p.t0,k=1-q/p.life;ctx.globalAlpha=k;ctx.fillStyle=p.c;drawPart(ctx,p,q,k)}ctx.restore();
  if(LB.prep.actif())return;   /* dessiné à blanc : aucun bruit */
  EFXL.forEach((c,i)=>{if(t>=c[0]&&once('efx'+i))MUSIC.fx(c[1])});
  if(t>=EPI_SHOTS[1]&&once('epmus')&&!MUSIC.scoring)setTheme(4);   // without the outro file (MUSIC.score), the menu theme comes back after the silent first shot   // the menu theme comes back after the silent first shot
}
/* the epilogue in the series frame; flag lb-ch2-outro (written at the end or on Skip, not to be confused with lb-ch2-end): it plays only at the first true ending outside the Trial (hub or alone), then only by ▶ Outro */
const EPI=LB.cine.create({key:'outro',amorce:AMORCE_C2.outro,scenes:()=>CINE_D.outro.map((d,i)=>({d,txt:()=>ECAP_TXT()[i],col:i===4?CH_COL[3]:'',draw:cineScene(drawEpilogue)})),
  onTick:t=>{if(!$('menu').hidden)gt=S.epT0+t},onEnd:()=>CDA.free()});
function playEpilogue(cb){DA2.enter('outro');MUSIC.fadeStop(1.5);MUSIC.bedStop();S.mode='epilogue';S.epT0=gt;S.cineDone={};S.parts=[];S.epCb=cb;resetCine(S);S.cineDone={};hideCard();$('skip').hidden=true;$('hdEye').textContent=_('Epilogue','Épilogue');
  /* le combat est rendu, le film se prépare derrière le fond à la lanterne : rien ne se cuit pendant qu'il joue (docs/decisions/2026-12-30-premier-lancement.md) */
  LB.fondTexte.film($('stage'),EPI,()=>{if(LB.audio.music)MUSIC.score('musique-outro');S.epT0=gt;EPI.play(endEpilogue)})}
function endEpilogue(){if(S.mode!=='epilogue')return;const cb=S.epCb;S.epCb=null;$('skip').hidden=true;S.mode='card';cb&&cb()}


