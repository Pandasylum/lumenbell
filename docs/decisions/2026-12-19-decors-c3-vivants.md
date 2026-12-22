# Décors du Chapitre III : volume, perspective et vie (19 décembre 2026)

Validé par Kevin (« Parfait ») sur planche jouable : `docs/archive/planches/c3-decors-vivants.html` (sources `docs/archive/planches/src-c3-decors/`, boutons Avant / Après, les trois phases, Décor seul, Sonner la cloche, menu). Méthode : celle de la refonte du C1 (`2026-12-18-decors-c1-vivants.md`).

## Décision
- **Un seul lieu pour les trois phases** (LORE : la forêt et son village, la souche sous la tour), recomposé en entier comme un tableau. Il change d'état par phase (`DV_T.ph`) : I la nuit calme ; II le vent se lève (voûte, lianes, herbes, feuilles, brume, nuages) ; III le parvis est soulevé et fissuré autour de la souche, les veines battent plus fort. En phase III une brume pâle monte derrière le boss (`DV_T.voile`) : la tour s'y fond, la souche et le cerf s'en détachent (retour de Kevin, 19 déc. : manque de contraste).
- **Perspective** : ligne d'horizon à y 418, point de fuite sur la porte de la tour (451, 418). L'horizon bas découle de l'échelle validée du cortège (planche c3-profondeur). Dalles, chemin, bordures, bornes et racines fuient vers ce point ; les combattants (pieds à 470) sont au milieu du parvis.
- **Premier plan** : tronc noir à lierre et amadouviers, fougères dans les coins seulement (jamais devant les combattants), contreforts du grand arbre.
- **Plan du combat** : parvis ruiné (dalles pierre à pierre, ébréchées, moussues, à épaisseur), chemin centré à bordures, deux paires de bornes, mare, racines en relief. La lune est derrière : la tour et le tronc moyen jettent leur ombre vers nous ; le Veilleur est dans l'ombre, le boss au clair de lune.
- **Plan moyen** : muret d'enclos ruiné et deux piliers de porte (y 444), tour des Racines à trois pans (même silhouette, cloche et niche aux mêmes places, assises, collerette à modillons, socle, racines), tronc moyen, grand arbre creux.
- **Lointain** : deux rangs de troncs dans la brume, lisière, village à maisons sur sa colline (fenêtres qui vacillent, deux fumées), crêtes, lune.
- **Vie** : étoiles, nuages mats devant la lune, vol d'oiseaux, hibou sur le tronc moyen (cligne, tourne la tête, s'envole quand la cloche sonne et revient), lianes, herbes au vent, rides de la mare, brume en trois bancs. Mouvement réduit : le décor se fige, vols et chutes coupés.
- **Gardés tels quels** (déjà validés) : lune mate, cloche et battant, voûte de feuillage, branche maîtresse (`BRANCH`), offrandes, Sonneur, cortège (couloir recentré sur le chemin), veines, lucioles, vignette.

## En jeu
- `13-decor.js` (nouveau) : le paysage (`DV`, table `DV_T`). `12-da.js` garde les pièces validées (`DEC.kit`) et `BRANCH` ; `DEC.draw` passe par `DV`. Les anciens peintres (lointain, tour, troncs, sol) sont retirés.
- Calques : ciel + lointain, bois, plan moyen, sol (à partir de y 380), deux voûtes ; variantes à la demande libérées par `LB.mem` (`c3-nb` : menu et scènes sans la tour ; `c3-br` : branche cassée, sol soulevé). Gros plans de cinématique : ciel, bois, tour et arbres peints directement ; le sol reste un calque.
- Aucun timing, aucune valeur de combat, aucun texte touché. Ancres inchangées : `GY`, `TOWER`, `DEC.MOON/TX/TP`, `BRANCH`, creux et bougies.

## Points à connaître
- Ajouts de dessin, pas de lore : muret et piliers de l'enclos, bornes, mare, hibou, maisons du village.
- Coût par image mesuré sans carte graphique : environ 15,5 ms contre 12,5 ms avant (calques supplémentaires) ; à juger sur APK.
- La planche a été construite sur l'ancien `site/ch3` : son `build.py` ne se rejoue plus tel quel ; le fichier HTML livré fait foi.
