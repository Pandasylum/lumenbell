# C7, phase I : allègement de la montée (27 décembre 2026)

Demande de Kevin relayée par la Direction : alléger la montée sans aucun changement visible ni de jeu (repère : C6 phase II, 4 Mpx et 89 Mo).

## Fait
- Les calques des planches ne se cuisent qu'au premier dessin (`TARD`, `chapters/ch7-the-first-bell/src/js/08-images.js`), avec les teintes de leur création.
- Le faux canvas de chaque module ne garde plus ses pixels.
- Les réductions d'une salle peinte se rendent avec elle : les six restaient en mémoire.
- Tout passe par `tools/c7_montee.py` : aucune planche changée.

## Pas atteint
- Mémoire : environ 120 à 140 Mo par salle en combat (220 à 241 avant), pas 89. Restent l'image de la salle suivante chargée d'avance, le géant et ses calques de travail, le décor.
- Sur une partie d'une traite elle monte encore (géants des salles passées gardés) : à peu près 360 Mo au sommet de la tour (480 avant), mesuré sans ramasse-miettes forcé avant.
- Mpx : inchangés (13 à 23). Le gros est le géant recomposé à pleine taille (ombre, liseré, lumière) : le réduire changerait l'image.

La tour VII reste fermée (`2026-12-27-c7-montee-code.md`). Pas mesuré sur le Redmi.
