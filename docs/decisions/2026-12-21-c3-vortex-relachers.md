# C3 : un vortex à chaque relâcher (21 déc. 2026)

Décision de Kevin (planche `docs/planches/c3-vortex-relachers.html` validée) : tout relâcher du C3 a son vortex, fait des éléments du sort, rien sur le Veilleur.

- Égarés porteurs (phase III : sort Égarés, rages, ultime) : les flammes de leurs bougies se condensent en petite boule de feu ; relâcher = braises. Vortex commun du tenir (`vortex`, 48-p3-fx.js), matière `flame`. Dessin seul : `th.vy` (20-p1-logic.js), aucune règle de jeu changée (lâcher tôt reste sans coût pour un porteur).
- Villageois de la phase I : feuilles mortes ; marcheurs de la phase II : brins de liane ; boule de la phase II : brins de ronce de la boule. Petit vortex dédié `miniVortex` (28-p1-render.js), 10 éléments, boule de 20 px ; il se défait en douceur si on lâche avant.
- Cerf, charge fleurie : option B. Les fleurs semées par ses sabots se lèvent en pétales, forment la boule de floraison contre laquelle il se brise (matière `petal`, `chargeVortex`). Le geste (tenir puis relâcher) ne change pas.
- Écart à la planche : la boule de la phase II est une couronne de ronces, pas une boule de fer ; ses éléments sont donc des brins de ronce (pas de rouille).
- Non repris : les tenir de rage du cerf gardent la poussière (matière `dust`), à trancher avec Kevin.

## Reprise dans la DA du C1 (21 déc. 2026, planche `docs/planches/c3-vortex-da.html` v3 validée)
Kevin : boule « trop grosse et trop moche ». Remplace les points ci-dessus sur le dessin de la boule et la charge du cerf.
- Une seule boule pour tout le C3 : cœur mat à 4 tons (`noyau`, table `NOY`, 26-fx.js), éléments du sort rangés par-dessus et visibles, puis liseré de lune et fentes quand elle est pleine (`noyauDessus`) ; ombre posée au sol. Ni disque lisse, ni flash : elle éclate en morceaux de sa matière.
- Deux tailles : petite pour un renvoi d'ennemi (villageois, marcheurs, boule de la phase II : `MVR` 11 px ; porteurs : `VT.sm`, 13 px), grosse pour l'absorption (tenir de la phase III et cerf : `VT.rb` 30 px), pour la lisibilité.
- Cerf, charge fleurie : les fleurs de sa ramure sont arrachées en pétales et forment la grosse boule ; la ramure se dégarnit pendant le tenir et refleurit doucement quand il se replace (`chgBloom`, `bloomK`). Les fleurs semées au sol restent un décor du sort.
- Rage 2 du cerf : il lance des pétales pendant le tenir, ils forment la grosse boule (petalVortex) ; rage 1 et dernier assaut gardent la poussière (rien lancé). Kevin, 21 déc. 13 h 20.
