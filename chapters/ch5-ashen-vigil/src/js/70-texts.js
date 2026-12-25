/* ---------- textes ---------- validés par Kevin le 22 déc. 2026 (docs/decisions/2026-12-22-lore-c5.md, § 3). Récit seulement, aucune aide de jeu. */
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Silvered',"L'Argenté"),
    entree:()=>_('Beneath the tower, an old man raises his lantern and bars the way. Behind him, an open chain hangs from the wall, and the ash is stirring.','Sous la tour, un vieil homme lève sa lanterne et barre le passage. Derrière lui, une chaîne ouverte pend au mur, et la cendre remue.'),
    fin:()=>_('The old man falls. Then the ash rises, and the giant he was protecting steps forward.',"Le vieil homme tombe. Alors la cendre se lève, et le géant qu'il protégeait s'avance."),
    mort:()=>_('The Watcher falls at the foot of the chain. The old man lowers his lantern and returns to his companion.','Le Veilleur tombe au pied de la chaîne. Le vieil homme baisse sa lanterne et retourne auprès de son compagnon.')},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('The Unchained','Le Désenchaîné'),
    entree:()=>_('The Unchained grew in the dark until he stood taller than the wall that held him. He lays the old man on the steps and faces the Watcher.',"Le Désenchaîné a grandi dans l'ombre, jusqu'à dépasser le mur qui le retenait. Il dépose le vieil homme sur les marches et fait face au Veilleur."),
    fin:()=>_('The Unchained staggers. The old man gets up and takes his arm, and together they climb toward the top.','Le Désenchaîné chancelle. Le vieil homme se relève, lui prend le bras, et tous deux montent vers le sommet.'),
    mort:()=>_('The Unchained strikes the Watcher down on the steps. The ash is quick to cover him.','Le Désenchaîné abat le Veilleur sur les marches. La cendre a tôt fait de le recouvrir.')},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>_('The Silvered and the Unchained',"L'Argenté et le Désenchaîné"),
    entree:()=>_('The stairs lead to a room beneath the great lantern. Ash covers everything, even the sheets. The old man and the Unchained stand before the bed, side by side.',"L'escalier mène à une chambre, sous la grande lanterne. La cendre y couvre tout, jusqu'aux draps. Le vieil homme et le Désenchaîné se tiennent devant le lit, côte à côte."),
    fin:()=>_('The ash settles in the room. The Unchained lies down at the foot of the bed where the old man rests.','La cendre retombe dans la chambre. Le Désenchaîné se couche au pied du lit où repose le vieil homme.'),
    mort:()=>_('Together, they have bested the Watcher. The room falls quiet again.','À deux, ils ont eu raison du Veilleur. La chambre retrouve son silence.')}};
/* partie 2 de la phase III (docs/decisions/2026-12-22-lore-c5.md) */const NOM3B=()=>_('Silvergrave','Cendre-Argent');
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
