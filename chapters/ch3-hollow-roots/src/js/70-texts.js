/* ---------- langue : textes d'interface (boutons, pause) ---------- */
/* Lot 11 : sortis de 96-loop.js, même code. Cartons de phase : dans 74-flow.js ; cinématiques : dans 80-cine.js, à côté de leurs durées (règle 6). */
/* la leçon des flammes (Kevin, 1er janv. 2027) : tenir, puis relâcher, une phrase par geste ; mêmes tournures que la leçon commune (LB.CONSIGNE, shared/js/36-ecran.js) */
LB.CONSIGNE.push(
 {id:'flammes',pc:()=>_('*Hold* the mouse button or {t} to draw in the flames.','*Maintiens* le clic ou {t} pour aspirer les flammes.'),
  tel:()=>_('*Hold* your finger on the screen to draw in the flames.',"*Maintiens* le doigt sur l'écran pour aspirer les flammes."),
  pad:()=>_('*Hold* A to draw in the flames.','*Maintiens* A pour aspirer les flammes.'),
  pc2:()=>_('*Click* or press {t} to draw in the flames.','*Clique* ou appuie sur {t} pour aspirer les flammes.'),
  tel2:()=>_('*Tap* the screen to draw in the flames.',"*Touche* l'écran pour aspirer les flammes."),
  pad2:()=>_('*Press* A to draw in the flames.','*Appuie* sur A pour aspirer les flammes.')},
 {id:'renvoi',...Object.fromEntries(['pc','tel','pad'].flatMap(m=>[[m,()=>_('*Let go* to send the ball back.','*Relâche* pour renvoyer la boule.')],[m+'2',()=>_('*Press again* to send the ball back.','*Recommence* pour renvoyer la boule.')]]))});
function applyLang(){
  document.documentElement.lang=LB.lang.cur;
  $('retryBtn').textContent=_('Retry','Réessayer');
  LB.wardSym();
  $('skip').textContent=_('Skip ›','Passer ›');
  if(S.mode!=='menu')hud()}
