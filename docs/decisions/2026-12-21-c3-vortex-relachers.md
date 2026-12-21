# C3 : un vortex à chaque relâcher (21 déc. 2026)

Décision de Kevin (planche `docs/planches/c3-vortex-relachers.html` validée) : tout relâcher du C3 a son vortex, fait des éléments du sort, rien sur le Veilleur.

- Égarés porteurs (phase III : sort Égarés, rages, ultime) : les flammes de leurs bougies se condensent en petite boule de feu ; relâcher = braises. Vortex commun du tenir (`vortex`, 48-p3-fx.js), matière `flame`. Dessin seul : `th.vy` (20-p1-logic.js), aucune règle de jeu changée (lâcher tôt reste sans coût pour un porteur).
- Villageois de la phase I : feuilles mortes ; marcheurs de la phase II : brins de liane ; boule de la phase II : brins de ronce de la boule. Petit vortex dédié `miniVortex` (28-p1-render.js), 10 éléments, boule de 20 px ; il se défait en douceur si on lâche avant.
- Cerf, charge fleurie : option B. Les fleurs semées par ses sabots se lèvent en pétales, forment la boule de floraison contre laquelle il se brise (matière `petal`, `chargeVortex`). Le geste (tenir puis relâcher) ne change pas.
- Écart à la planche : la boule de la phase II est une couronne de ronces, pas une boule de fer ; ses éléments sont donc des brins de ronce (pas de rouille).
- Non repris : les tenir de rage du cerf gardent la poussière (matière `dust`), à trancher avec Kevin.
