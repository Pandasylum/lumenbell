# C7, phase II, lot 2 : les rages du Premier dans le jeu (27 décembre 2026)

La rage, l'ultime et le percer du Premier se jouent en Normal, d'après la planche `docs/planches/c7-p2-premier.html` (gestes validés par Kevin le 26 décembre, `2026-12-26-c7-combat-premier.md`). Suite de `2026-12-27-c7-premier-code.md`. Tour VII toujours fermée.

## Appliqué (déjà décidé)
- Rage 1 : bloquer, feinte, tenir, sauter, puis percer le poignet. Ultime : bloquer, tenir, feinte, sauter, tenir puis relâcher, percer le cœur. Gestes, temps, dessin et blessures de la planche.
- La feinte : une image transparente nous traverse, lui ne bouge pas. Une garde levée à ce moment coûte 1 PV. Le vrai coup garde l'arme noire, la lueur violette et l'ombre au sol.
- Règles communes : un geste raté coûte 1 PV, la rage va au bout, puis repart tant que le Premier n'est pas touché. Seuils, dernier assaut et PV : `LB.BOSS_RULES`.
- Tissu arraché : de vrais pans d'étoffe à plis, doublure, galon et fils, qui planent puis se posent. Aucun ne passe devant son visage.

## Proposé, à valider en jouant
- Le point faible reste ouvert 0,9 s (1,2 s en Facile), comme à la montée. Manqué : aucun PV perdu, la rage repart, sans cri ni lever de l'esprit.
- La rage 2 du Difficile est branchée au second seuil, avec ses gestes et sa blessure au dos. Le marteler ne l'est pas.
- Une rage déjà ratée : le dernier vortex, relâché à temps, part quand même et éclate sur lui, mais le point faible ne s'ouvre pas.

## Écarts avec la planche
- Les gestes ne sont pas annoncés par une barre ; l'aide visuelle commune les montre à qui l'active.
- La première feinte ne va pas plus lentement que les suivantes.
- Après une rage ratée, la suivante commence l'esprit déjà levé.

## Poids
Combat ordinaire (`tests/squelette.js ch7 phase2`) : inchangé, 6,7 Mpx recopiés par image et 62 Mo de calques.
Pendant l'ultime, mesuré à part avec un autre compteur (un sort y donne 5,7 Mpx et 81 Mo) : 9,5 Mpx par image et 96 Mo au plus haut. L'esprit blanc reste à l'écran tout du long. Sa toile s'arrête où il s'arrête et ses liserés partagent un calque ; avant cela, 12,1 Mpx et 107 Mo. À essayer sur le Redmi.

## Plafonds des contrôles
Dessin fabriqué depuis la planche validée, comme au lot 1 : 33 petites lueurs dans `11-premier.js` au lieu de 27 ; le poing d'encre de l'ultime inscrit comme dessin neuf (`tests/pieces.json`) ; l'encre qui nourrit le vortex (`vortexO`) admise, la boule est la pièce commune (`EF.boule`).

## Pas fait
- Lot 3 : contenu propre au Facile (sans feinte, gestes en moins) et au Difficile (marteler), entrée et sortie de phase. En attendant, les deux jouent le contenu du Normal.
