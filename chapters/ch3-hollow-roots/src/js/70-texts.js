/* ---------- langue : textes d'interface (boutons, pause) ---------- */
/* Lot 11 : sortis de 96-loop.js, même code. Cartons de phase : dans 74-flow.js ; cinématiques : dans 80-cine.js, à côté de leurs durées (règle 6). */
function applyLang(){
  document.documentElement.lang=LB.lang.cur;
  $('retryBtn').textContent=_('Retry','Réessayer');
  $('ward').textContent=_('Block','Bloquer');
  $('skip').textContent=_('Skip ›','Passer ›');
  if(S.mode!=='menu')hud()}
