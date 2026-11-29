# Chapitre II, lot 3a : le dessin de l'Ancien de Rouille en combat (maquette A15)

Date : 2026-11-29. Statut : **validé** (Kevin : la maquette A15 prime sur l'ancien dessin ; timings, impacts, positions de parade, entrée et mort inchangés). Rendu seulement.

Référence : `da/maquette-a15-ancien.html` (`ancienCorps`, `brasProche`, `ancre`, `jambe`, `etage`, `epaule`, `harponArt`). Fichier : `32-boss-rust-king.js` (`AN15`, `drawBoss1`).

## Fait

- L'Ancien en jeu n'était pas celui d'A15 (bronze verdâtre, torse de trois cloches, ancre fine). Il est redessiné avec les pièces d'A15, couleurs et matières comprises : fonte rouille, jambes à trois colliers sur un pied en lèvre de cloche, trois étages à lèvre dentée, cœur de tôle éventrée aux barreaux tordus et lueur turquoise fixe, épaules-enclumes, cloche-tête penchée avec sa lampe et son battant, bandoulière, cage de lanterne éteinte, lambeau de cape, ancre en croissant à pattes barbelées, harpon à ardillons.
- Calques et matières d'A15 : traits de rouille estampés sur la pièce, un liséré de lumière sur les deux bords tournés vers les sources, ombre portée sur ce qui est dessous seulement.
- Articulé : bras proche à deux articulations (épaule, coude, poignet), bras lointain idem. Il ne respire plus (plus de gonflement du corps) : seuls bougent les articulations, la lampe, la cage de lanterne et la cape.
- Ancre sur le dos, saisie à la main : le bras monte la chercher, la main se cale sur sa poignée, puis l'ancre est maniée avec les gestes existants (`anim1` : coup, balayage, chaîne, glas), dont aucune durée ni aucun angle n'a changé.

## Inchangé

- Timings, `S.clapTip`, `S.harpTip`, `S.harpHand`, `S.kingHead`, anneaux du glas (tout est calculé comme avant), phases I et III, entrée, mort, sorts, ripostes, `shared/`.
- L'ancre en main arrive au même point que l'ancienne (centre du croissant à 300 px de la main, sur le même axe).

## À valider

- Le cône de lumière sous la cloche-tête (éclat du glas) et la lampe qui se découpe sur la tête n'existent pas dans A15 : retirés, la lampe de la maquette reste, son éclat suit le glas.
- Le harpon lancé est dessiné à 0,55 de l'échelle d'A15 (il est long de 240 px dans la maquette, 80 px dans l'ancien jeu).
- Les cinématiques d'entrée et de mort appellent le même dessin : l'Ancien y est donc rouille aussi (la tour de la transformation reste en bronze vert : raccord à voir dans le lot entrée/mort).
- Coût : deux calques de 1512 x 648 par image, comme la maquette ; à surveiller sur téléphone.
