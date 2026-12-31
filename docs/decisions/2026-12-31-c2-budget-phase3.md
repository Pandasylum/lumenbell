# C2 phase III, plafond de budget recalé (31 déc. 2026)

`budget.js ch2 3` échouait sur la PR 829 et sur main : 2889 poses (plafond 2841) et 30056 points (plafond 24350), les gerbes des récifs (`RPR.gerbe`, `LB.matiere.jaillit`). Mesure stable (trois lancements identiques).

Cause probable, non prouvée : le plafond a été pris sur un moment moins chargé du combat. À `63b78c2` le test mesurait 0 partout (la navigation du test échouait) ; `41dea16` l'a réparée et il regarde désormais le moment le plus chargé. Le code des gerbes n'a pas changé depuis `41dea16`. Cette PR ne touche pas la phase III du C2.

Kevin, 31 déc. : « Si c'est ok pour toi et que tu considères que c'est son risque, recale la limite ».

Décision : seul le plafond `ch2 3` monte à 2889 poses et 30056 points, la plus petite marge utile. Aucun autre plafond ne bouge. Le test prévient toujours si la phase s'alourdit encore. Rien n'est allégé : un allègement de `jaillit` (partagé) ou moins de gerbes en phase III reste possible dans un lot à part.
