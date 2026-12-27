/* ---------- textes ----------
   « À ÉCRIRE » : chaque texte se propose, se fait valider, puis remplace le repère (docs/LORE.md, docs/GLOSSAIRE.md). Récit seulement, aucune aide de jeu. */
const VIDE=()=>_('TO WRITE','À ÉCRIRE');
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Tower Remembers','La tour se souvient'),entree:VIDE,fin:VIDE,mort:VIDE},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('The First','Le Premier'),
    entree:()=>_("At the top, an old man sits at the foot of his own portrait. When he sees the Watcher's lantern, he rises, as if he had been waiting for it.","Au sommet, un vieil homme est assis au pied de son propre portrait. Quand il voit la lanterne du Veilleur, il se lève, comme s'il l'attendait."),
    fin:()=>_('The First goes down on one knee. He has found the one he sought, but his hands no longer obey him.',"Le Premier pose un genou à terre. Il a trouvé celui qu'il cherche, mais ses mains ne lui obéissent plus."),
    mort:()=>_('He returns to his place. He will have to hold a while longer.','Il regagne sa place. Il lui faudra tenir encore.')},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>_('The Oath','Le serment'),entree:VIDE,fin:VIDE,mort:VIDE}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
