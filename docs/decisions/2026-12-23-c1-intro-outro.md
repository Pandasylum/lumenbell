# Chapitre I : intro et outro réanimées

Validé par Kevin le 23 décembre 2026 (15 h 49). Planches : `docs/planches/c1-intro.html`, `docs/planches/c1-outro.html` (reprises de la PR 537).

- Textes, durées, ordre des plans et instants forts inchangés : la bande-son de chaque film est un seul fichier.
- Intro, plan 2 : le Veilleur traverse le pont en ombre, derrière le parapet ; seule sa flamme garde sa couleur. Aucun œil sous l'arche.
- Intro, plan 4 : la chaîne au premier plan porte la scène. Deux secousses, une montée en tension, le maillon se fend en trois fois, un souffle, il cède. Le Colosse n'est qu'une ombre au fond, sans yeux ; il s'envole vers la brèche, jamais vers la caméra.
- Outro, plan 1 : le fanal est déjà allumé (le Veilleur l'allume à la fin de la phase III). Une bourrasque couche le feu, il tient, le Veilleur s'incline.
- Outro : la statue et le plan 2 (les vallées) ne changent pas.

## Au codage
- `80-cine-intro.js` et `88-cine-outro.js` : table `PLANS`. L'ancienne ombre (`ombreCol`) et les anciens plans sont retirés. `SOMMET` (`78-cine-kit.js`) reçoit `feu {vent, h}`.
- Téléphone paysage, plan 3 : plan moins serré (Veilleur en pied, ses bottes au-dessus de la légende) ; outro 1 cadrée 11 px plus haut, le bas du décor ne se voit plus.
- Médiane par image, vrai lecteur, 1204 × 540, serveur sans carte graphique, avant / après : intro 13,5 / 14,5, 10,5 / 17, 15,5 / 16,5, 37,5 / 39,5, 35 / 44,5 ms ; outro 25 / 18, 10,5 / 10, 27,5 / 15,5, 14,5 / 9,5, 17,5 / 11, 11 / 10,5 ms. Mesure bruitée. Pas mesuré sur le Redmi, calage du son pas écouté.
