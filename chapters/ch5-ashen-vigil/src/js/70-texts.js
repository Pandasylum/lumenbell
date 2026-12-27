/* ---------- textes validés (docs/decisions/2026-12-22-lore-c5.md, mot pour mot) : récit seulement, aucune aide de jeu ---------- */
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Silvered',"L'Argenté"),
    entree:()=>_('Beneath the tower, an old man raises his lantern and blocks the way. Behind him, an open chain hangs on the wall, and the ash is moving.','Sous la tour, un vieil homme lève sa lanterne et barre le passage. Derrière lui, une chaîne ouverte pend au mur, et la cendre remue.'),
    fin:()=>_('The old man falls. Then the ash rises, and the giant he was protecting steps forward.',"Le vieil homme tombe. Alors la cendre se lève, et la géante qu'il protégeait s'avance."),
    mort:()=>_('The Watcher falls at the foot of the chain. The old man lowers his lantern and goes back to his companion.','Le Veilleur tombe au pied de la chaîne. Le vieil homme baisse sa lanterne et retourne auprès de son amie.')},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('The Unchained','La Désenchaînée'),
    entree:()=>_('The Unchained grew in the dark until she stood taller than the wall that held her. She lays the old man on the steps and faces the Watcher.',"La Désenchaînée a grandi dans l'ombre, jusqu'à dépasser le mur qui la retenait. Elle dépose le vieil homme sur les marches et fait face au Veilleur."),
    fin:()=>_('The Unchained staggers. The old man gets up and takes her arm, and together they climb toward the top.','La Désenchaînée chancelle. Le vieil homme se relève, lui prend le bras, et tous deux montent vers le sommet.'),
    mort:()=>_('The Unchained strikes the Watcher down on the steps. The ash soon covers him.','La Désenchaînée abat le Veilleur sur les marches. La cendre a tôt fait de le recouvrir.')},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>_('The Silvered and the Unchained',"L'Argenté et la Désenchaînée"),
    entree:()=>_('The stairs lead to a bedroom beneath the great lantern. Ash covers everything, even the sheets. The old man and the Unchained stand side by side in front of the bed.',"L'escalier mène à une chambre, sous la grande lanterne. La cendre y couvre tout, jusqu'aux draps. Le vieil homme et la Désenchaînée se tiennent devant le lit, côte à côte."),
    fin:()=>_('The ash settles in the room. The Unchained lies down at the foot of the bed where the old man rests.','La cendre retombe dans la chambre. La Désenchaînée se couche au pied du lit où repose le vieil homme.'),
    mort:()=>_('Together, they have beaten the Watcher. The room is quiet again.','À deux, ils ont eu raison du Veilleur. La chambre retrouve son silence.'),
    /* une fois unis : le nom, la défaite, et le passage pour les lecteurs d'écran */
    boss2:()=>_('Silvergrave','Cendre-Argent'),
    mort2:()=>_('Silvergrave closes over the Watcher. In the morning, the wind carries away what is left of him.',"Cendre-Argent se referme sur le Veilleur. Au matin, le vent emporte ce qu'il en reste."),
    union:()=>_("The old man pours his light into his companion's empty lantern.",'Le vieil homme verse sa lumière dans la lanterne vide de son amie.')}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
