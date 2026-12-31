# Chapitre I, phases II et III : rages fixes et trois ultimes (27 décembre 2026)

Planche : `docs/planches/c1-ultimes.html` (sources `src-c1-ultimes`). Validée par Kevin le 27 décembre 2026 : « Ok, on part sur ça, c'est beau et dynamique ».

## Ce qu'il a demandé
- « Il s'agit de sort de timing pour que ça soit plus proche de ce que je fais actuellement » ; « Chapitre 1, ligne bloqué ou esquive, donc » : un seul geste par phase, esquiver à la Fonderie, bloquer au Clocher.
- « À 2 parties, donc 2 ultimes, et peut-être voir des rages pour que ça soit des rages fixes. » ; « Sur garder le coup de queue à la fin de la rage. »

## Rages : toujours la même suite (`RAGE2`, `RAGE3`)
| | Facile | Normal | Difficile, rage 1 | Difficile, rage 2 |
|---|---|---|---|---|
| Fonderie | griffes, queue (3 coups) | griffes, débris, queue (5) | cri à trois rochers, griffes, queue (6) | cri à trois rochers, débris, deux queues (7) |
| Clocher, première partie | queue de feu, deux coups de marteau, queue (4) | queue de feu, trois coups de marteau, queue (5) | la même, deux queues (6) | queue de feu, grêle, queue (7) |
| Clocher, seconde partie | queue de feu, deux ondes, queue (4) | queue de feu, trois ondes, griffes, queue (7) | la même, deux queues (8) | danse des chaînes : quatre boules, trois queues (8, inchangée) |

Le coup de queue ne vient qu'à la fin. La rage du pont, déjà fixe, ne change pas.

## Ultimes (Facile, Normal, Difficile : nombre de coups)
- Fonderie, 4, 6, 8 : griffes, tornades levées à coups d'ailes, masse de lave (pas en Facile), puis il plonge sous le lac et en jaillit.
- Clocher, première partie, 4, 6, 8 : charge, griffes, puis il s'envole, passe devant la lune et tombe sur nous.
- Clocher, seconde partie, 5, 6, 8 (31 déc., `2026-12-31-c1-ultime-tour-plus-court.md`) : marteau, masses de feu, boule enchaînée, puis son marteau boit tout le feu de la tour.
- Contres, scènes de fin, PV et seuils inchangés.

## Règles
- Un raté coûte 1 PV. La suite va au bout, le contre ne part pas, et la même suite recommence. Vaut aussi pour les rochers du cri, qui ne comptaient pas avant : à juger par Kevin en jouant.
- Après une rage, chaque sort ordinaire garde un coup de queue à la fin ; deux après la rage 2 du Difficile. En Facile, jamais deux. Au Clocher, le nombre ne redescend pas à la seconde partie. En Difficile, seconde partie, il monte à deux au lieu de trois après la rage 2.
- Le Facile a moins de coups et plus de temps entre les coups des ultimes ; jamais d'accélération avec la difficulté.
- Terrassé pendant un ultime : aucun autre coup ne part, il revient à sa pose et le combat au repos reprend l'image.
- Haut fait « Embrasement » : donné par l'ultime de la seconde partie, dans toutes les difficultés.

## Dessin
- Gestes et feu fabriqués depuis les planches par `tools/c1_ultimes.py` (`27-ultimes-kit.js`), jamais retouchés à la main. Même source que `10-montee.js` du C7 : 27 lignes semblables, notées dans `tests/squelette-ecarts.json`. Ses quatre halos sont ceux de la planche validée : plafond de `tests/da-baseline.json` relevé pour ce fichier seul.
- Mouvement réduit et réglage des secousses respectés.
- Relu en images par un œil neuf. Deux reprises sur la planche : ses ailes ne sont plus coupées au bord du calque quand il passe devant la lune, et sa main serre le manche du marteau posé au sol (elle s'arrêtait juste au-dessus).
