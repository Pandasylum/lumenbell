# C5, phase II : les rages arrachent de vrais morceaux du décor

Demande de Kevin (24 déc. 2026, 17 h 38 UTC) : « pour la rage du P2, s'il prend des éléments du décor : que ça ressemble au décor et que ça soit des vrais éléments du décor qui ne reviennent pas : ça donne de la vie ».

Décidé : ce que le boss prend est une pièce visible du décor, prise là où elle est ; elle manque ensuite jusqu'à la fin de la phase, cinématique de fin comprise.

Validé par Kevin le 25 déc. 2026 (carte « Oui, tout le C5 »), sur `docs/planches/c5-p2-sorts.html` :
- rage 1 : le bout de la balustrade, trois marches de l'escalier du fond avec leur rampe, puis une dalle du palier (pas de dalle en Facile). Trous et débris restent ;
- rage 2 (Difficile) : l'escalier du fond, déjà ouvert, s'écroule marche après marche dans le vide ; les deux dernières pendent, tombent sur le palier et rebondissent vers le Veilleur (c'est le coup à bloquer) ;
- les temps n'ont pas changé.

Outils : `S2.morceau`, `S2.poseM` (pièce découpée dans l'image même du décor), `GT.poing` (le poing fermé dessus) et l'état `{f, p}` de `S2.arriere` dans `src-c5-decors/d2.js` ; `etatDecor`, `restes`, `eclats2`, `volM` dans `src-c5-p2/jeu2.js`. Au codage : cuire l'état abîmé avant la rage, jamais pendant.

Confirmé par Kevin le 26 déc. 2026, 17 h 06 UTC (« ui pour c5 », à la question : ce que le boss arrache doit-il rester cassé jusqu'à la fin du combat ?). Vérifié en images dans le jeu, combat gagné entier en Normal et en Difficile : balustrade, marches et volée du fond manquent de la rage à la dernière image de la scène de fin ; la verrière percée au premier contre finit brisée à l'ultime.
