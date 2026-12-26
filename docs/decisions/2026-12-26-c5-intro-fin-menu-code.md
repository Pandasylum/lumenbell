# C5 : intro, fin et menu dans le jeu

Planches validées par Kevin, reprises telles quelles : `docs/planches/c5-intro-outro.html` (24 et 25 décembre 2026) et `docs/planches/menus-c5-c7.html` (25 décembre 2026).

- Textes et durées : `80-cine.js`. Intro : `81-cine-*.js`. Fin : `89-cine-*.js`. Menu : `61-menu-scene.js`. Aucun dessin ni texte nouveau.
- Le premier plan de l'intro reprend le dernier de la fin du Chapitre IV ; la tour VI et sa porte viennent des planches du Chapitre VI, réduites à ce qui se voit (`BR6`). Quand le Chapitre VI est dans le jeu, ses dessins font foi.
- Fondu au noir entre les plans : celui de `LB.cine` (0,8 s), commun aux chapitres, à la place de celui de la planche (0,6 et 0,5 s).
- Un plan ne garde en mémoire que ses propres pièces (`CINE5.garde`).
- Au menu, la salle est peinte plus haute (600 au lieu de 540, `S1.salle`) : le décor remonte et le Veilleur pose les pieds sur la dalle. Le décor du combat ne change pas.
- Commun : bouton de l'Épreuve élargi pour les noms longs (`35-charte.js`, `36-ecran.js`), couleurs du Chapitre VI dans `LB.CH_COL` et `LB.CH_LIS`.
- Halos (`tests/da-baseline.json`) : plafonds des fichiers 61, 81 et 89 fixés au nombre que contiennent ces planches validées (lueur de la tour, lanterne du Veilleur, yeux du Désenchaîné, tour VI).
- `81-cine-neige.js` recopie 29 lignes du Chapitre IV (tour, pics, neige de son dernier plan) : c'est l'image que l'intro reprend, le reste du fichier du IV n'est pas chargé ici.
- Écarts avec la planche de la fin, plans 2 et 3 (la chambre) : la pièce est celle où la phase III s'arrête, verrière brisée (PR 620), donc des éclats de verre au sol et un jour plus clair, retenu à .42 pour garder le vieil homme lisible.
- Écart, plan 4 de l'intro : caméra plus basse de 9 à 12 unités, pour que la légende ne touche pas les pieds.
- `89-cine-breche.js` recopie environ 100 lignes du décor du Chapitre VI (la tour VI et sa porte, derniers plans de la fin) : un chapitre ne charge pas les fichiers d'un autre, et les mettre dans `shared/` alourdirait tous les chapitres pour deux plans.
- Mémoire : menu 4,9 Mpx et 27 Mo, intro 4 Mpx et 27 Mo, fin 43 Mo, dans la fourchette des Chapitres I à IV (21 à 51 Mo). La chambre de la fin se cuit pendant la carte de fin de la phase III (`LB.prep`), sinon avant le premier plan.
- Commun : un nom de boss de plus de 20 lettres (« L'Argenté et le Désenchaîné ») s'écrit plus petit sur téléphone ; il passait sous le bouton Menu (`28-ui.js`, `35-charte.js`).
