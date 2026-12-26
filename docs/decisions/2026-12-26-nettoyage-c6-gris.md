# Nettoyage : blocs gris du C6 et test toujours vrai du C4

Les trois phases du C6 passent par `20-combat.js` (`TABLES[1..3]`) : le moteur « blocs gris » du modèle (`30-p2-gris.js`, branches `else GRIS…` de `74-flow.js` et `96-loop.js`) ne tournait plus. Retiré. Au C4, `if(!casse||1)` (toujours vrai) du lustre : condition retirée. Image et jeu identiques ; test `ch6-p1.js` passé.
