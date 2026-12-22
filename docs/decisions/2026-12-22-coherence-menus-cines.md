# Menus et cinés accordés au jeu refait (22 déc. 2026)

Demande de Kevin (22 déc.) : après la refonte, vérifier que tout soit cohérent partout. La relecture et la fusion sont confiées à la Direction. Planche Avant / Après : `docs/planches/coherence-menus-cines.html`. Repères : la Voix du C2 pour les personnages, la P1 refaite du C1 pour les décors.

## Ce qui change
- **Menu du C3** : lune, forêts, maisons et feuillage viennent du décor du combat (`DV.pieces`) ; la bête est le masque du cerf du jeu (`BN.masque`), dans l'ombre, liseré de lune. Une nuit douce passe derrière le titre, par-dessus les troncs.
- **Menu du C1** : la matière du nouveau Colosse se devine dans la silhouette (`MS_T.matiere`).
- **Ondes de cloche** des outros du C1 et du C3 : `LB.fx.onde`, comme en combat, aux mêmes instants.
- **Carte de fin du C2** : le cerf deviné prend la ramure en lyre et le crâne long du vrai, toujours à peine visible.
- **Intro du C1, plan du Veilleur, téléphone paysage** : la légende passait sur ses jambes. Même gros plan au départ (4,2), mais le Veilleur est à droite ; ses pieds passent au-dessus de la légende avant qu'il ne revienne à sa place (`VEIL`, `cadreTel`). Reste, environ deux secondes : la première ligne croise sa cape et son bras, et le bas de son bâton passe derrière le bouton Passer. Visage et lanterne toujours dégagés. Sur PC, rien ne change.

## Vu, laissé tel quel
Hub (tours, vortex, boutons), menu du C2, intros du C2 et du C3 : cohérents. Boutons et légendes : même charte partout.

## Pas tranché
La tour du C3 a un toit pointu au hub, des créneaux dans le combat. Écart de goût, à voir avec Kevin.

## Mesures (serveur sans carte graphique, téléphone paysage)
Temps par image, avant puis après : menu C1 10,3 / 10,3 ms, menu C3 1,6 / 1,4 ms. Calques : menu C1 38 Mo, menu C3 19 Mo, inchangés. Pas mesuré sur Redmi. `tests/squelette.js` : l'écart « intro légende 3 » du C1 est réglé.
