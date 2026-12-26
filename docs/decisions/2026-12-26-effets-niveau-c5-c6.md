# Effets communs au niveau des C5 et C6

État : VALIDÉ par Kevin le 27 déc. 2026 (heure de Bruxelles) sur la planche `docs/planches/effets-niveau-c5-c6.html` : « ui » à « Le reste de la planche des effets te va ? ». Suite de `2026-12-26-effets-communs.md`.

Demandes de Kevin, 26 déc. 2026 :
- « Dôme des C5 et C6 : le souffle commun était moins beau que l'actuel. On garde donc le jeu tel quel. - donc à modifier dans le commun et monter à ce niveau les autres »
- « bah tout les effets du coup pour être du niveau non ? »

Fait :
- souffle sur le dôme des C5 et C6 : une seule pièce, `LB.passe` (`29-passe.js`), image inchangée ;
- eau en jet, souffle de feu, geyser, boule du vortex : redessinés dans la pièce commune ;
- lumière qui court dans une tige, un joint ou un brin, choc et cri, ce qui file vers une gueule : `29-matiere-lumiere.js`, à la place des traits et des anneaux propres à chaque chapitre (C1 à C4, C6) ;
- C1 : le mur fendu par la main de lave porte de vraies fentes (`LB.fx.fente`).

Refusé : le souffle de vent refait au C3 (tempête et brame du Cerf). Kevin : « et pour le soufle de vent, je dirais avant, ça fait plus vent que le rose ». Le vent d'origine reste.

À suivre, à part : la vague (« vague on pouvait revoir avec la nouvelle refonte », puis « forme peut évolué si besoin »).

Pas touché ici : vague (« Oui, bien la »), glace, plante, foudre, étoile des coups, poussière. Temps des sorts, dégâts et règles inchangés.

Coût : les flammes vues de près ont une bande plus fine (`FIN`), une seule par ton, rendue après vingt secondes sans servir. Deux écarts connus relevés dans `tests/squelette-ecarts.json` : C5 phase I 34 à 40 Mo, C6 phase III 68 à 79 Mo ; `main` en était déjà à 39 et 77. Pas essayé sur téléphone.
