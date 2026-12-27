# C7, phase II, lot 1 : le Premier dans le jeu (27 décembre 2026)

Les quatre sorts ordinaires du Premier se jouent sur le sommet validé, d'après la planche `docs/planches/c7-p2-premier.html` (`2026-12-26-c7-combat-premier.md`). Kevin, 27 décembre : « tu lanceras le codages et la fusion de ce que tu veux au reset ». Tour VII toujours fermée, absente de l'APK, de l'exécutable et de l'archive.

## Appliqué (déjà décidé)
- La chaîne, les éclats, le rayon, la cloche : gestes, temps, contres et dessin de la planche. Un geste raté coûte 1 PV, l'enchaînement va au bout, pas de contre. Tout arrêté : contre à 1 PV, 2 si tous les appuis sont parfaits.
- PV et pauses communs (`LB.BOSS_DIFF`, `LB.RECUP`) ; tenirs communs (`LB.tenir`).
- Textes d'entrée, de fin et de défaite : ceux de `2026-12-22-lore-c7.md`.

## Proposé, à valider en jouant
- Premier tour : un sort seul. Ensuite, un ou deux sorts (deux, six fois sur dix), jamais le même tour deux fois de suite. La chaîne et les éclats ouvrent un enchaînement ; le rayon et la cloche ne font que conclure, comme sur la planche.

## Écarts avec la planche
- Le bouclier, le dôme et leurs éclats sont ceux du jeu.
- Sans dôme, la pierre, les anciens Veilleurs et la cloche mettent 0,3 s à se refermer, la marge commune des tenirs (planche : 0,14 à 0,36 s).
- La défaite : il finit sur le coup qui nous abat, sans le dernier coup de hache de la planche ; puis il repose sa hallebarde et on le retrouve sur son trône, derrière la carte.

## Poids
Format téléphone, neuf secondes de combat (`tests/squelette.js ch7 phase2`) : 6,7 Mpx recopiés par image et 62 Mo de calques. Repère, le C6 phase II : 4 Mpx et 89 Mo. Le décor fixe est cuit dans trois images. Les plafonds du chapitre reçoivent les compteurs du dessin fabriqué, comme pour la montée, provisoirement.

## Pas fait
- Lot 2 : rages, ultime, percer final. Les seuils de rage sont déjà marqués sur sa jauge mais rien ne s'y passe.
- Lot 3 : Facile et Difficile (jouables, avec le contenu du Normal), entrée et sortie de phase.
