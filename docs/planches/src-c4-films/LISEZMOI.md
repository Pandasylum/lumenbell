# Intro et outro du chapitre IV : sources de la planche
`python3 build.py <racine du dépôt> <sortie.html>` lit `site/ch4/index.html` et y accroche les dix plans refaits, à côté de ceux d'aujourd'hui. Planche muette, aucun code du jeu avant la validation de Kevin.
- `accroches.py` : points de branchement (liste de ce qu'il faudra coder). `outils.js` : courbes par points, cadre borné, rafale, paquets de neige.
- `intro.js` (`n1` à `n5`), `outro.js` (`m1` à `m5`) : un plan par fonction, instants en secondes depuis le début du plan. `planche.js` : l'interface.
Inchangés : textes, durées (37,5 s et 40 s, donc la musique), dessins, aileron du Grand Blanc.
Ajouts à juger : la lettre prise par la neige (intro 1) ; le novice qui s'endort (intro 2) ; la lanterne encore allumée le premier jour (intro 3) ; la flamme offerte au Scribe (outro 1).
Coût par image, médiane et 95 % (serveur, 960×540), avant puis après, plan par plan : intro 8/9 11/17, 13/15 15/26, 6/6 11/13, 11/12 14/17, 27/36 27/38 ; outro 16/24 13/18, 9/11 9/12, 9/11 11/13, 5/7 8/9, 4/7 5/7 ms.
Au codage : tour IV et falaise sont cuites plus fines pour les gros plans (`FIN4`), mémoire à mesurer.

## Perspective (23 décembre)
`perspective.js` : un point de fuite par plan. Salle : `salle5` (tables des novices, eux derrière ; grand livre, page qui se lève) ; table : `tab5` (planches, feuilles ligne par ligne, lanterne, flaque de lune). `falaise.js` : bord et paroi de la route, aussi dans l'outro 3. Les feuillets du sol de la salle sont couchés : au codage, cela touche aussi le décor de la phase III.
