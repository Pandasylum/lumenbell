# C5 : le Veilleur guide son esprit

Kevin, 25 décembre 2026 : « Est-ce que le veilleur devrait pas faire la même animation que son esprit, comme s'il le guider en restant loin ? », puis, après un essai sur deux contres du C3 et du C4 : « Veilleur qui guide ok ». Étendu ici aux douze contres de rage et d'ultime du C5. Planches seulement.

- Même geste que l'esprit, 0,08 s avant lui, à sa place. Au choc, il tient son coup jusqu'à ce que l'esprit l'ait donné, puis il encaisse : la main cède, le bâton vibre, le buste recule, la cape claque, les bottes tiennent.
- Aucun temps changé : ni l'esprit, ni les dégâts, ni la fenêtre du joueur.
- Rien devant le visage, la main toujours visible sur la hampe : bâton couché, il passe sous le menton ; dressé ou en arrière, le bras s'ouvre vers le dehors. La crosse ne reste jamais vue par la tranche.
- Relu par un œil neuf : sept défauts de bras et de visage, dont cinq déjà là avant, repris.
- Réglage commun : `geste` et `tenue5` dans `docs/planches/src-c5-p1/esprit.js`. Chaque contre donne ses coups dans `choc` ([instant, force]) : `contres.js`, `contres2.js`, `contres3.js`.
- Les cinématiques n'ont pas de contre avec esprit : rien à refaire.

À juger au codage : la fluidité sur le Redmi.
