# C3 · Phase III (Le Bois-Sourd) en jeu : la souche, puis le cerf de bois

Décision de Kevin du 8 décembre 2026 : la planche `c3-boss-p3` v7 est validée en entier ; elle passe en jeu (lot 1 : le combat ; lot 2 : le réveil par le chef, même branche).

## Fait (lot 1)
- Dessin : `js/44-boss3.js` (souche à deux bras en IK, cerf de bois, lanterne éteinte, blessures), `js/46-fx3.js` (les 14 scènes de la planche : 8 sorts, 2 × (rage 1, rage 2, ultime) ; contres ; transition ; chute). Les scènes sont jouées à l'heure du jeu depuis le départ de chaque sort (`S.sps`) et superposées au décor, au Veilleur du jeu et aux blessures qui restent (`S.wd`).
- Logique : `SP.p3a` (souche) et `SP.p3b` (cerf) dans `04-tables.js`, tables F/N/D de la planche reportées telles quelles (clés `easy`, `normal`, `hard`) ; `32-p3.js` (sorts, `turn3`, contres, blessures, passage souche → cerf). Même moteur que les phases I et II (séries, combos, gestes) : tap, tenir puis relâcher (`rel`, avec une tenue maximale `cap` par menace), Brame = tenir jusqu'à la grande rafale (`pass` puis `rel`, Relâche piégée).
- Deux parties, PV du boss remis à neuf à la seconde (`hp3`, `rages3` : 8 / 10 / 12, rages [4] / [5] / [8, 5], aucun écart). Veilleur non soigné entre les deux parties.
- Blessures durables : rage 1 souche = couronne et bois gauche arrachés (le morceau reste au sol) ; rage 2 (Difficile) = bras droit arraché ; ultime = la souche se fend, le cerf en sort (moitiés, éclats et bras restent au sol) ; rage 1 cerf = poitrail ouvert sur la lanterne éteinte, ramure fleurie (palier 3) ; rage 2 (Difficile) = un bois brisé, épines, fleurs fanées, Sonneur muet (palier 4) ; ultime : cerf à genoux, la lanterne tombe au sol, glas, plan final. En Facile et Normal, palier 4 au dernier assaut.
- Correction demandée par Kevin : les Porteurs (et tout ce qui est au niveau du Veilleur) passent derrière le bras de la souche (perspective : le bras est posé au sol à y 474, le Veilleur à y 432).
- Contres : ceux de la planche (orage, foudre bleu-blanc, sol fendu en étoile, tornade de foudre pour le cerf) pour les rages et l'ultime ; version légère (tir d'ambre, une foudre) pour une série normale. La foudre n'utilise pas `LB.foudre` (ambre) : la planche validée est bleu-blanc, comme le C1.
- Flux : phases I → II → III (`READY = 3`), carte « Phase III », retour de la partie 2 au cerf, vraie fin (`lb-ch3-end`) à la chute du cerf. Musique `p3` en 4 paliers reliée (forme I, forme II, après rage 1, après rage 2 ou dernier assaut en F/N). Hub non relié.
- Test : `tests/ch3-p3.js` (ajouté à la CI du C3).

## Fait (lot 2)
- Entrée de la phase III = le réveil par le chef (scène `reveil` de la planche, `SP.p3a.reveil`) : il ramasse son bâton, recule, invoque (cloche fêlée ×3, cercle de racines), plante, la souche jaillit, il part à droite ; première vue obligatoire, « Passer » ensuite. Le chef et ses poses viennent de la phase II (`D2` exporte `IDLE, PO, lp, loc`).
- Sons : lecture de l'état (`sfxStep3`) avec le stock existant, aucun fichier nouveau.

## Pas fait
- Sons dédiés de la phase III ; musique d'entrée propre.

## À valider (Kevin)
- Titres des cartes « The Deafwood » / « Le Bois-Sourd » (provisoires, projet Lore), aucune phrase de récit.
- Facile et Normal : le bras droit de la souche est arraché au début de l'ultime (animation de 0,5 s) puisqu'il n'y a pas de rage 2 ; il reste au sol pour le cerf.
- Veilleur non soigné au passage souche → cerf.
- Réessayer la phase III depuis la partie 2 reprend au cerf (PV du boss pleins, souche brisée au sol).
