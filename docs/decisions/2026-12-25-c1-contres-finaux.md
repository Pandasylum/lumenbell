# C1 : contres de rage et d'ultime, dans le jeu

Planche validée par Kevin le 25 décembre 2026 (« Le reste me semble ok ») : `docs/planches/contres-finaux-suite.html`. Le Veilleur guide son esprit : `2026-12-25-veilleur-guide-esprit.md`.

## Ce qui est codé
- Pont : rage, un pan du parapet sous le menton ; rage 2 (Difficile), la dalle qui bascule ; ultime, le Veilleur de lumière en deux coups.
- Fonderie : l'esprit renverse le creuset ; rage 2 (Difficile), le chariot.
- Clocher : rage, il est pris par sa chaîne et écrasé deux fois ; rage 2 (Difficile), sa propre masse ; ultime, la cloche de lumière, qui continue dans la scène de sa mort.
- Les plaies restent jusqu'à la fin et passent d'une phase à l'autre ; le pont, la Fonderie et le sommet du Clocher restent cassés, statue et outro comprises.
- Anciens contres retirés. La foudre ne reste qu'à la dernière rage de sa première vie, celle qui le ramène à la vie : la planche n'en change rien.

## Durées
Départ du contre jusqu'à la garde reprise : 3,3 s, 3,9 s et 3,9 s au pont ; 4,3 s et 4,5 s au Clocher ; l'ultime du Clocher frappe à 3,62 s. Table `RIP_T`, une seule source. Dégâts, paliers et gestes du joueur inchangés.

## Écarts avec la planche
- La caméra de l'ultime se prolonge sans coupure dans la mort (la planche y repassait par un petit zoom à part).
- L'onde de la cloche : 4 anneaux et 6 passes au lieu de 12 et 15, aucun anneau en mouvement réduit ni en mode économe.
- Un très grand esprit est peint un peu plus petit que l'écran, puis agrandi.
- Les morceaux tombés de son corps restent au sol ; sur la planche ils s'effaçaient avec la scène.
- Après le contre, il reprend sa garde du jeu, pas la pose figée de la planche.
- Phrase lue par le lecteur d'écran : « Riposte réussie. », déjà dans le jeu, à la place du halo et de la foudre.

## Coût
Une image, serveur sans carte graphique, moyenne / la plus lourde. Clocher, rage : 24 / 41 ms avant, 41 / 77 après. Rage 2 : 23 / 37 avant, 46 / 95 après. Ultime : 23 / 68 avant, 50 / 98 après (planche : 54 / 241). Pont, rage : 44 / 101 avant, 35 / 56 après. Ultime du pont : 25 / 48 avant, 46 à 55 / 95 à 107 après. Fonderie : 37 / 89 avant, 29 / 54 après. Pas mesuré sur le Redmi.
Calques du Clocher : 22 Mo avant, 26 après (le sommet abîmé, cuit d'avance ; un état à la fois, plus le suivant). Plafond relevé dans `tests/squelette-ecarts.json`.
