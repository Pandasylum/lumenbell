# C6 dans le jeu : intro, choix, fin et menu (25 décembre 2026)

Kevin : « pour cette nuit : priorité C5/C6 - tout coder et intégrer ». Rien de redessiné : cinématiques validées (`docs/planches/c6-cines.html`, PR 627) et menu validé (`docs/planches/menus-c5-c7.html`, PR 640).

## Ce qui est en place
- `chapters/ch6-the-breach/src/js/19-x-films.js` : plans 0 à 5 (intro) et 15 à 22 (choix, les deux fins, fin commune), fabriqués depuis la planche par `ACORN=<acorn> node tools/c6_films.js` ; jamais retouchés à la main. `tools/c6_films_prep.js` dit ce que chaque plan demande : chaque calque est cuit pendant le plan d'avant et rendu dès qu'il ne sert plus.
- `80-cine.js` : durées, fenêtres des phrases (personne ne parle pendant un coup), bruits, musique. `61-menu-scene.js` : le menu. Épreuve de l'ombre / Trial by Shadow.
- `shared/js/24-cine.js`, facultatif pour tous : `dit` (phrases à leur heure), `voix` (italique), `appui` et `st.suite` (un carton qui attend un geste et change la suite), `LB.CH_COL[7]`. Bouton de l'Épreuve élargi pour tous les chapitres.

## Le choix
Huit secondes, un seul bouton, aucune consigne. Appuyer : le Veilleur frappe et prend la lanterne (`sacrifier`). Ne rien faire : il scelle Vharos (`sceller`). `LB.choixVharos`, lu par le Chapitre VII ; revoir la fin permet de refaire le choix, le dernier compte.
- Les 0,8 premières secondes n'écoutent pas (appui resté de la carte d'avant), ni une touche gardée, ni Échap. « Passer » n'existe pas pendant ces huit secondes.
- Un appui pendant que Vharos parle attend la fin de sa phrase ; la lanterne s'avive un peu pour dire que c'est entendu ; le coup suit sans noir.

## Écarts voulus
- Corrections de décor des cinématiques reprises dans la brèche du jeu (battant qui flotte, blocs épais, fentes du ciel qui partent du dedans).
- Téléphone : calques des plans larges à 1,2 pixel par unité ; fond de la brèche et lointain du menu peints par bandes, une par image.
- Plafonds de halos (`tests/da-baseline.json`) : `19-x-films.js` 36, `61-menu-scene.js` 2, `80-cine.js` 1 (la lanterne qui s'avive) ; les autres viennent des planches validées, sans en ajouter.
- Poids (`tests/squelette-ecarts.json`) : menu 55 Mo et 9,6 Mpx par image, intro 65 Mo et 7,7 Mpx, fin 78 Mo et 7,5 Mpx. Du même ordre que le C1 (51 Mo, 8 Mpx). Légende sur 23 px des jambes du Veilleur au plan 21 : cadrage validé.
- `19-x-films.js` et `ch5/89-cine-breche.js` ont sept lignes en commun : tous deux tirés de la même planche de la tour VI ; noté dans `tests/squelette-ecarts.json`.
- `tests/ch6-parcours.js` : le chapitre d'une traite, trois difficultés, les deux choix.
