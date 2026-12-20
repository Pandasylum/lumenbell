# Décors prolongés jusqu'aux bords de l'écran en paysage mobile (20 décembre 2026)

Validé par Kevin (« fusionne », PR 411). Planche : `docs/planches/decors-larges.html` (v2).

- En paysage sur téléphone, l'arène garde sa place (16:9, toute la hauteur, mêmes positions, même toucher). Le décor de chaque phase continue à gauche et à droite jusqu'au bord de l'écran. Le boss peut déborder de l'arène.
- Les côtés sont vraiment dessinés dans la continuité de chaque décor. Le miroir est interdit : la v1 l'utilisait, Kevin l'a refusée (« tout est dédoublé »). Le phare, la lune et la tour restent uniques.
- Les pièces de coin du premier plan (souches, membrures, fougères) sont posées au bord de l'écran.
- Code commun : `shared/js/32-ailes.js` (`LB.ailes`). Les calques de décor pleine largeur passent par `LB.ailes.layer` et leur dessin va de `XL` à `XR`.
- Sur ordinateur et en portrait, X = 0 : rien ne change.
- Tout nouveau décor (C4 compris) suit la même recette.
