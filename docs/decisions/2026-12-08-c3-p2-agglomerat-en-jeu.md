# C3 · Phase II (La Ramure) en jeu : le chef sur l'agglomérat

Décision de Kevin du 8 décembre 2026 : skin de la planche `c3-boss-p2-agglomerat` (fusion, repos, rage, ultime), sorts, timings et contres de la planche `c3-boss-p2` v2 (arrivée par la forêt, bâton de chef, 4 sorts au pas de 0,45 s, contre de rage Étreinte et ultime en grande foudre ambre, sans cloche).

## Fait
- Dessin : `js/10-chef.js` (chef de la planche, sans mode « screen »), `js/42-draw2.js` (masse d'égarés, chef hissé à x 712 / pieds y 372 / échelle 0,82, fusion, sorts, contres, chute). Chute : la masse se déchire en deux, le chef finit à genoux à x 700, échelle 1, bâton et andouiller au sol (même pose que la fin du chef seul, pour l'intro de la P3).
- Logique : `SP.p2` (`04-tables.js`), `30-p1.js` (sorts marcheur, fouet, racine, boule, étreinte, glands, vfinal ; `turn2`), flux `72-flow.js` (phase I → « Continuer » → phase II, frise des phases, `READY = 2`). PV, seuils, rages : `LB.BOSS_DIFF` / `LB.rageState` communs (aucun override).
- Commun : la grande foudre du C2 passe en `LB.foudre` (`shared/js/26-foudre.js`), teinte ambre en paramètre ; le C3 n'en recode rien. Le C2 garde pour l'instant ses deux copies (41-beacon-da.js, 43-sans-fond-da.js) : à faire pointer vers `LB.foudre` dans une PR à part.
- Sons : stock existant seulement (aucun fichier nouveau) ; musique `p2` reliée.
- Test : `tests/ch3-p2.js`, ajouté à la CI du C3.

## À valider (Kevin)
- Rage 2 (Difficile), Pluie de glands « 2 + 1 » : lue comme 5 glands au pas 0,45 (1,35 / 1,8 / 2,7 / 3,6 / 4,05). Contre de la rage 2 = grande foudre comme la rage 1.
- Dernier assaut Difficile : Fouet, Racine, Boule, Fouet (4 coups), puis un Marcheur final.
- Cartes de la phase II : « The Boughs » / « La Ramure », aucune phrase de récit (à fournir par le projet Lore).
- Enchaînement avec la P1 : les égarés de la masse partent des positions couchées de la planche, pas exactement de celles de la fin de la P1.
