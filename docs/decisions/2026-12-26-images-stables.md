# Images de référence : un sort donne la même image, seul ou en série

Défaut trouvé par le fil des tenirs ratés, confirmé sur le jeu de `main` après la PR 684. Rien ne change à l'écran ni au jeu : seul `tests/references.js` bouge.

## Le défaut
Tous les sorts d'un chapitre passaient dans la même page : chacun héritait des précédents (tirage au hasard, heure, particules, Veilleur, compteur de coups). Pris seul, ou au second passage du test, un sort donnait une autre image : 97 images de sorts sur 103. Sept références du C2 phase II (`harpon`, `vague`, `lame`, `double`) avaient été prises ainsi : le passage complet les disait changées à tort, seul le second passage les acceptait.

## La correction
Une page neuve par sort, trois à la fois, comme les scènes en avaient déjà une. Seuls, ensemble ou dans l'ordre inverse : 103 images sur 103 identiques à l'octet. Seuils, double prise, accord cité et contrôle par rapport à la base : inchangés. Un changement vu au premier passage ne peut plus se perdre au second.

## Les images à reprendre
Même code du jeu, ancien outil puis nouveau : 97 images de sorts diffèrent entre les deux outils, et 96 références sont à remplacer. Ce qui bouge : oiseaux, nuages, neige, forme d'un éclair, place d'un boss ou d'un projectile tiré au sort, et le compteur de losanges, qui comptait au C1 les coups des sorts d'avant.

Accord de Kevin, 26 déc. 2026, 18 h 23 UTC : « oui alors », à la question « refaire ses 96 photos témoins et fusionner la PR 687 ? Rien ne change dans le jeu : mêmes sorts, mêmes dessins ». Ces images montrent le même dessin que celles d'avant : l'accord d'origine de chaque sort reste valable, on le retrouve dans l'historique de `tests/references.json` et dans la décision du chapitre.
