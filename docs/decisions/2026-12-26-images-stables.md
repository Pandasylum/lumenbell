# Images de référence : un sort donne la même image, seul ou en série

Défaut trouvé par le fil des tenirs ratés, confirmé sur le jeu de `main` après la PR 684. Rien ne change à l'écran ni au jeu : seul `tests/references.js` bouge.

## Le défaut
Tous les sorts d'un chapitre passaient dans la même page : chacun héritait des précédents (tirage au hasard, heure, particules, Veilleur, compteur de coups). Pris seul, ou au second passage du test, un sort donnait une autre image : 97 images de sorts sur 103. Sept références du C2 phase II (`harpon`, `vague`, `lame`, `double`) avaient été prises ainsi : le passage complet les disait changées à tort, seul le second passage les acceptait.

## La correction
Une page neuve par sort, trois à la fois, comme les scènes en avaient déjà une. Seuls, ensemble ou dans l'ordre inverse : 103 images sur 103 identiques à l'octet. Seuils, double prise, accord cité et contrôle par rapport à la base : inchangés. Un changement vu au premier passage ne peut plus se perdre au second.

## Les images à reprendre
Même code du jeu, ancien outil puis nouveau : 97 images de sorts diffèrent entre les deux outils, et 96 références sont à remplacer. Ce qui bouge : oiseaux, nuages, neige, forme d'un éclair, place d'un boss ou d'un projectile tiré au sort, et le compteur de losanges, qui comptait au C1 les coups des sorts d'avant.

Accord de Kevin, 26 déc. 2026, 18 h 23 UTC : « oui alors », à la question « refaire ses 96 photos témoins et fusionner la PR 687 ? Rien ne change dans le jeu : mêmes sorts, mêmes dessins ». Ces images montrent le même dessin que celles d'avant : l'accord d'origine de chaque sort reste valable, on le retrouve dans l'historique de `tests/references.json` et dans la décision du chapitre.

## Un seul navigateur juge les images (26 décembre, soir)
La CI (Chromium 156) refusait deux images du souffle du C4 que nos machines (159) acceptaient. Reproduit ici avec les deux navigateurs : la machine n'y est pour rien, seule la version compte. Dix à dix-huit pixels bougent de trois tons au plus, et la compression en fait cinq et dix blocs.

Le test se sert maintenant toujours du même navigateur, celui qui a pris les images (`NAVIGATEUR`, 159.0.8154.112). S'il manque, il est téléchargé chez Google et son empreinte vérifiée ; sans lui, le test échoue. Seuils et comparaison inchangés. En changer se fait dans une PR à part, avec les images qui bougent.

Défauts semés, images refusées (carrés comptés), ancien outil puis nouveau sur une machine en 156 : mêmes chiffres partout.

| Défaut | Ancien | Nouveau |
|---|---|---|
| Aucun (C1 à C4) | 0 sur 16 | 0 sur 16 |
| C1, chaîne grossie de 15 % | 5 sur 5 (5 à 13) | 5 sur 5 (5 à 13) |
| C1, chaîne grossie de 8 % | 5 sur 5 (4 à 12) | 5 sur 5 (4 à 12) |
| C1, tour élargie de 8 % | 5 sur 5 (10 à 20) | 5 sur 5 (10 à 20) |
| C1, tour élargie de 4 % | 5 sur 5 (3 à 15) | 5 sur 5 (3 à 15) |
| C1, teinte de la tour | 5 sur 5 (26 à 38) | 5 sur 5 (26 à 38) |
| C1, tour lointaine élargie de 11 % | 1 sur 5 (9) | 1 sur 5 (9) |
| C2, dôme agrandi de 5 % | 3 sur 3 (51 à 59) | 3 sur 3 (51 à 59) |
| C3, dôme agrandi de 5 % | 4 sur 4 (62 à 67) | 4 sur 4 (62 à 67) |
| C4, dôme agrandi de 5 % | 3 sur 4 (41 à 68) | 3 sur 4 (41 à 68) |

Écartés : le grain sur cinq prises, qui laissait passer la chaîne grossie de 15 % ; la comparaison sans compression, qui demandait un nouveau seuil et 217 fichiers de plus.
