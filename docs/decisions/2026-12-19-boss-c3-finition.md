# Finition des boss du C3 (lot 8 VFX)

Validé par Kevin le 19 déc. 2026 sur `docs/archive/planches/c3-boss-finition.html` (version 1 de la planche). Demande : les boss du C3 manquaient du côté effrayant et beau du Colosse, « moins propres, moins bien finis ».

## Ce qui change
- Recette du Colosse appliquée au bois : chaque pièce a trois tons (ombre, aplat, plan clair étroit côté lune), liseré de lune pâle sur l'arête, plus de contour vert sur toute la forme. La lanterne est la seule touche chaude, sur les plans tournés vers le Veilleur. La sève reste rare et nette (yeux taillés en feuille dans une orbite creuse, veines à cœur clair en rage). Aucun halo en fusion.
- P1, les égarés : visage refait (arcade lourde, orbites, mâchoire à dents, vrai trois quarts), déchirure de poitrine à côtes, épaulières à facettes, membres en volume, racines du dos à liseré. Réseau au sol sans vert hors signal.
- P2, le chef : ramures épaisses en os, masque de crâne d'écorce, plastron à deux plaques, ventre ceint de racines, manteau à plis. Bâton et fouet inchangés.
- P3, souche et cerf : écorce et os plus contrastés, sprites retouchés dans leur silhouette (ombres, plan de lune, arcade, facettes de l'épaule et de la cuisse), jambes du cerf redessinées (cuisse galbée, genou, sabot fendu).

## Ce qui ne change pas
Silhouettes, rigs, gestes, durées, sorts, lore. La transition souche vers cerf est celle du jeu.

## Refusé (ne pas refaire)
- Nouveau design de la souche et du cerf (bête voûtée, échardes, détails partout) : « on perd le charme », « on perd le côté propre du Colosse ». Propre = grandes formes nettes, peu de détails.
- Version 2 de la planche (souche repeinte à facettes, liens qui claquent à la transition) : non retenue.

## Code
`25-boss-fin.js` (kit `FIN`, égaré, chef), `24-p1-boss.js`, `34-p2-boss.js`, `44-p3-boss.js` (palettes, `decorate`, `leg`).
Coût de script mesuré (`tests/draw-cost.js`, poste sans GPU) : P1 3,2 à 3,5 ms par image, P2 4,4 à 5,7 ms, P3 inchangé. Égarés et chef restent dessinés en direct : à cuire en calques si l'APK le demande.

## Suite
Entrées, sorties et transitions des boss du C3 à refaire (naturelles et fluides, modèle : la transition de la P3) : lot à part, planche d'abord.
