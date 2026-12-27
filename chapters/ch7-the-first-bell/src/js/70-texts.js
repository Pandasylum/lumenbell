/* ---------- textes ----------
   « À ÉCRIRE » : chaque texte se propose, se fait valider, puis remplace le repère (docs/LORE.md, docs/GLOSSAIRE.md). Récit seulement, aucune aide de jeu. */
const VIDE=()=>_('TO WRITE','À ÉCRIRE');
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:VIDE,entree:VIDE,fin:VIDE,mort:VIDE},
  2:{eye:()=>_('Phase II','Phase II'),boss:VIDE,entree:VIDE,fin:VIDE,mort:VIDE},
  3:{eye:()=>_('Phase III','Phase III'),boss:VIDE,entree:VIDE,fin:VIDE,mort:VIDE}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
