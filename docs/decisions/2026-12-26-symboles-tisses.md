# 26 décembre 2026 · Symboles tissés dans les étoffes

**Demande de Kevin** : le symbole du tabard « a l'air de bouger indépendamment » du tissu, « pareil sur les drapeaux », « l'air posé dessus ».

**Règle** : un symbole sur un tissu ne se dessine jamais en ligne droite par-dessus. Il se dessine dans le repère de l'étoffe, suit chaque pli et prend l'ombre et la lumière du tissu.

**Recette commune** : `LB.tisse` (`shared/js/19-tisse.js`), jamais recopiée dans un chapitre. Le chapitre donne le tracé du symbole et la façon dont son tissu se plie.

**Où** : tabard du Veilleur (normal et demi-tour, une seule écriture), bannières de la porte du C6, de la terrasse et de la grande salle du C4, de la crypte du C5 et de la cour, étoles du Doyen et de Vharos, sort de l'étole, tablier du vieil homme du C5.

**Écarts au rendu d'avant** : le tabard du Veilleur a deux plis légers ; les bannières de la crypte du C5 bougent un peu. Dessins des symboles, couleurs et architecture inchangés.

**Coût** : Veilleur, 0,34 à 0,40 ms de calcul par image (mesure sur ordinateur, sans carte graphique). Pas mesuré sur téléphone.

**État** : premier passage jugé par Kevin (« tellement mieux les symboles dans les tissus, à corriger partout où il y en a ») et fusionné, PR 673.

## Deuxième passage : partout où il en restait

**Tissés** : bannières du beffroi du C1 (phase III et fin), tentures de la salle des reflets du C2, tabard du Désenchaîné du C5. Au C7, dans la source des planches : portraits et fantômes, tabard du Premier (poitrine et pan), drapeaux du sommet, des paliers et du menu.

**Regardé en images, rien à corriger** : menus, intros et fins des C1 à C6, combats des C1 à C4, Hub, cour. Au C3, aucun symbole sur un tissu.

**Retouchés au passage, à l'écran** : le côté gauche des tentures du C2, brun comme le mur, est maintenant du tissu bleu à l'ombre. Au C7, les drapeaux sont d'une seule pièce jusqu'aux pointes : liseré lisse, plus de tranches, bas déchiré de la même teinte.

**Laissés, ce n'est pas un tissu qui plie** : emblèmes de métal (armure de la Sentinelle, médaillons, épaulières, marteau, chapeau), panneau tendu du trône du C7.

**Pas refait** : l'image fixe `terrasse.webp` du Hub garde une bannière du C4 d'avant, minuscule. Au passage, la page `menus-c5-c7.html` n'a eu que son menu VII reconstruit : son Hub ne se reconstruit plus depuis que le vrai a changé.

**État** : deuxième passage validé par Kevin le 26 décembre (« Ouiiii »). Tabard revu dans le nouveau saut du Veilleur : le symbole garde sa forme et suit l'étoffe.
