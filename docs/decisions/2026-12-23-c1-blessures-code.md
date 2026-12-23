# 2026-12-23 · Blessures du Colosse, codées

Planche validée par Kevin (« je valide tout », 23 déc. 2026) : `docs/planches/c1-blessures-2.html`. Règles communes C1 à C4 : `2026-12-23-blessures-v2.md` (PR 534). Remplace le dessin du C1 dans `2026-12-22-blessures-rages.md`.

1. **Quatre crans**, un par rage : épaulière, genou et tibia ; flanc, corne, lanière ; avant-bras ; cuirs, cuisse, ailes. Une rage sautée (Facile, Normal) : l'ultime fait partir les deux crans d'un coup.
2. **Rien ne guérit** : phase III, demi-tour, trois défaites et statue de pierre comprises. Pendant le demi-tour, chaque plaie reste du même côté du corps. Mort, la braise des plaies s'éteint avec lui.
3. **La posture voûtée s'efface quand il attaque** : les coups partent des mêmes points. Ni PV, ni timing, ni sort ne change.
4. **Écart avec la planche** : le recul du choc est réduit à 60 %, car il s'ajoute à celui que le jeu donne déjà au coup reçu.
5. Les pièces cassées se cuisent d'avance, sous la carte de victoire ou pendant l'entrée : rien ne se cuit à l'instant du choc.

Mesures, serveur sans carte graphique, 1204 × 540, médiane par image avant / après : phase I 26,3 / 27,8 ms, phase II 24,5 / 26,3 ; phase III, premier quartile 16,4 / 17,6 (médiane trop bruitée). Mémoire : 1 à 2 Mo de plus par phase. Entrée directe en phase III, sans carte avant : environ 0,15 s de plus. Pas mesuré sur Redmi.

`squelette.js`, tons chauds de la phase II : plafond connu relevé de 37 à 43 %. `main` était déjà à 42 ; les plaies ajoutent environ un point.
