/* ---------- textes ----------
   Validés par Kevin : docs/decisions/2026-12-22-lore-c7.md (français) et 2026-12-26-c7-textes-des-fins.md (anglais). Récit seulement, aucune aide de jeu. */
const TXT={
  1:{eye:()=>_('Phase I','Phase I'),boss:()=>_('The Tower Remembers','La tour se souvient'),
    entree:()=>_('The portraits are well kept, and they bring back old memories. But when the Watcher walks up to the first one, the canvas starts to move.',"Les portraits, bien entretenus, rappellent d'anciens souvenirs. Mais quand le Veilleur approche du premier, la toile se met à bouger."),
    fin:()=>_('The portraits go still again. But higher up, a bell starts to ring, as if calling the Watcher to come up.','Les portraits retrouvent leur calme. Mais plus haut, une cloche se met à sonner, comme pour inviter le Veilleur à monter.'),
    mort:()=>_('The Watcher falls beneath the portraits. Not one of them looks away.','Le Veilleur tombe au pied des portraits. Aucun ne détourne les yeux.')},
  2:{eye:()=>_('Phase II','Phase II'),boss:()=>_('The First','Le Premier'),
    entree:()=>_("At the top, an old man sits beneath his own portrait. When he sees the Watcher's lantern, he stands up, as if he had been waiting for him.","Au sommet, un vieil homme est assis au pied de son propre portrait. Quand il voit la lanterne du Veilleur, il se lève, comme s'il l'attendait."),
    fin:()=>_('The First drops to one knee. He has found the one he was looking for, but his hands no longer obey him.',"Le Premier pose un genou à terre. Il a trouvé celui qu'il cherche, mais ses mains ne lui obéissent plus."),
    mort:()=>_('He goes back to his place. He will have to hold on a little longer.','Il regagne sa place. Il lui faudra tenir encore.'),
    dit:()=>_("“I can't hold on much longer… Come closer.”",'« Je ne tiens plus… Approche. »')},
  3:{eye:()=>_('Phase III','Phase III'),boss:()=>_('The Oath','Le serment'),
    entree:()=>_('The great bell rings, though no one has touched it. The First stands up straight, but something else is looking through his eyes.',"La grande cloche sonne sans qu'on la touche. Le Premier se redresse, et ce n'est plus lui qui regarde."),
    fin:()=>_('Nothing can destroy the shadow. The white light is holding it back, and it is time to choose.',"Rien ne peut détruire l'ombre. La lumière blanche la tient, et il faut choisir."),
    /* une défaite par partie : k = 0, 1, 2 */mort:(k=0)=>[_('The First cannot stop his own hand.','Le Premier ne peut arrêter sa propre main.'),_('They fall side by side, and nothing stands in the way anymore.','Ils tombent côte à côte, et plus rien ne barre la route.'),_('The last light fades, and the bells go silent.','La dernière lueur disparaît, et les cloches se taisent.')][k],
    tenir:()=>_('“You must hold on.”','« Tu dois tenir. »'),
    /* le final : la légende avant le choix, puis ce que dit chaque chose que la lumière touche (cloche, fissure, lanterne) */
    avant:()=>[_('Nothing can destroy the shadow.',"Rien ne peut détruire l'ombre."),_('The white light is holding it back, and it is time to choose.','La lumière blanche la tient, et il faut choisir.')],
    choix:()=>[[_('Wake the world.','Réveiller le monde.'),_('No one should have to keep watch alone.','Que plus personne ne veille seul.')],[_('Break the seal.','Rompre le sceau.'),_('Let every chain fall.','Que toutes les chaînes tombent.')],[_("Take the First's place.",'Prendre la place du Premier.'),_('Carry the shadow, and the silence that comes with it.',"Porter l'ombre, et le silence avec elle.")]]}};
function applyLang(){document.documentElement.lang=LB.lang.cur;$('retryBtn').textContent=_('Retry','Réessayer');$('skip').textContent=_('Skip ›','Passer ›');LB.wardSym();if(S.mode!=='menu')vies()}
