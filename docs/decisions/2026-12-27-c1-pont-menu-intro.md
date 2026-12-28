# C1 : le pont, le menu et l'intro taillés pierre par pierre

Date : 27 décembre 2026. Statut : validé par Kevin.

- Pont, menu et intro : « très bien » (27 décembre, 20 h 58 UTC).
- Village de l'intro : première version refusée (« MAISON QUI SE CHAUCHE »), maisons écartées, puis « parfait » (21 h 33 UTC).

## Ce qui change
- Phase I : le pont, sa tour, son arche, ses gravats, les monts et la fumée sont bâtis pierre par pierre (`22-p1-pierres.js`, sur la pierre commune `LB.pierre`, `shared/js/33-pierre.js`). La lune et les nuages sont ceux du jeu entier (`LB.vol`).
- Menu : les nuages plats deviennent des masses.
- Intro : volcan à facettes, monts, falaise de colonnes, arche et piles du pont du combat, Clocher à baie ouverte où la cloche se voit, sapins.

Aucun temps, aucune zone de touche, aucun texte ne change. Coût du pont : 6,3 ms par image avant et après, sur ordinateur. Pas essayé sur le Redmi.

## Le village de l'intro
Chaque maison a son terrain et ne touche aucune autre ; plus elle est haute dans l'image, plus elle est petite. Le reste : maisons et lampadaires communs (`LB.vol.maison6`, `poteau6`) dans les tons de la vallée, route de terre, congère au pied du Clocher, fumée en filet. Les fenêtres s'éteignent toujours une par une, aux mêmes instants.

Planches : `docs/planches/c1-pont.jpg`, `c1-menu.jpg`, `c1-intro.jpg`, `c1-village.jpg`.
