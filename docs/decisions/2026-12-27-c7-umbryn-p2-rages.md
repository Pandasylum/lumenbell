# C7, phase III, partie 2, lot 2 : ses rages et l'ultime (27 décembre 2026)

Suite de `2026-12-27-c7-umbryn-p2-code.md`, d'après la planche validée `docs/planches/c7-umbryn-partie2.html`. Tour VII toujours fermée.

## Appliqué (déjà décidé)
- Rage 1 : elle crie, sa volée de fils, sa main balaie, la nuit tombe. Notre contre : la lune revient par la voûte, notre esprit fauche, celui du Premier abat sa lame.
- Rage 2 (Difficile seulement, second seuil) : ses deux mains, le souffle des têtes, la main clouée. Le Premier l'enchaîne et tire trois fois.
- Ultime (dernier PV) : la vague, le souffle, ses fils se referment. Notre esprit et celui du Premier frappent la dalle chacun leur tour, cinq coups. Sa jauge tombe à zéro, un silence, elle se remplit d'un coup ; le Premier se met devant nous, prend le coup et met le genou à terre.
- Un raté coûte 1 PV, la rage va au bout, puis repart sans le cri tant qu'elle n'est pas touchée (`LB.rageState`), comme en première partie.
- La salle cède avec elle : la voûte s'ouvre et les dalles se lèvent, sans jamais revenir en arrière. Une seule table (`RAGES`, `partie2.js`) sert à la planche et au jeu.
- Après l'ultime, la partie 3 suit sans carte dès qu'elle est inscrite (`PARTIES[3]`, `passe3`). D'ici là, la phase finit.

## Écarts avec la planche, relus par la Direction
- Deuxième rage : notre esprit tire avec le Premier, une corde de lumière nouée au même bras (demande de Kevin, 27 décembre : « de beau contre animé avec l'esprit, c'est le pivot de la puissance »). La planche est refaite avec lui.
- La plume : le museau reste noir et plein, la glace le couvre de bas en haut.
- Pas de rayons en éventail (règle de Kevin dans la montée) : à la première rage, la lune se rallume et sa clarté gagne les pierres derrière l'Umbryn ; à l'ultime, la lumière du puits fait de même, avec l'onde du choc.
- Les trois contres ont leurs bruits, pris dans les sons du sommet.

## Contrôles
- Plafond des halos de `14-umbryn2.js` : 48 à 60. Les douze de plus sont ceux des trois contres de la planche.
- `tests/tenirs.js` : le dôme ne se lève qu'à l'approche du sort ; « à bout de fatigue » ne s'essaie plus sur un tenir trop court pour y arriver.

## Pas fait
Les suites du Difficile et le réglage du Facile (lot suivant).
