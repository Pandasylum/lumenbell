# C7, phase III, troisième partie : le final de l'Umbryn et le choix, dans le jeu (27 décembre 2026)

Les huit attaques et le choix se jouent d'après la planche validée `docs/planches/c7-umbryn-partie3.html`. La partie est inscrite (`PARTIES[3]`), mais reste hors d'atteinte tant que la deuxième n'est pas dans le jeu. Tour VII toujours fermée, absente de l'APK, de l'exécutable et de l'archive.

## Appliqué (déjà décidé)
- Gestes, temps, contres, blessures gardées et esprits : ceux de la planche, fabriqués par `tools/c7_umbryn3.py`.
- Raté : 1 PV, puis la même attaque revient. Réussie : tous les PV sont rendus. La jauge ne bouge qu'à la huitième, où ses vrais morceaux tombent.
- Fenêtres larges, tenirs sans fatigue, le percer attend le joueur et ne se rate pas.
- Le choix : la lumière passe d'une chose à l'autre, garder le bouton confirme ; la souris et le doigt marchent aussi. Textes de `2026-12-26-c7-textes-des-fins.md`. La fin choisie est gardée sous la clé `fin` : `partager`, `briser` ou `porter` (`finChoisie`), puis `FILM.outro`.

## Proposé, à valider en jouant
- La scène s'arrête juste avant l'instant qui attend un geste (marteler, relâcher un vortex, percer) et repart avec lui.
- Un raté que la planche ne montre pas (deuxième blocage de l'attaque 3, blocages de la 7, saut de la 8) : le Veilleur encaisse, 2,2 s plus tard l'attaque reprend.
- Retour du menu : l'attaque en cours recommence ; au choix, on retrouve le choix.
- Musique : une seule piste, recalée au début de chaque attaque ; elle répète sa dernière mesure quand le joueur prend son temps. Calée par mesure, jamais écoutée.

## Poids
- 54 Mpx de calques au plus fort (73 avant de rendre ceux qui ne servent qu'à la cuisson, liste `P3V`), contre 14 pour la première partie. Environ 7 000 tracés par image. À essayer sur le Redmi avant d'ouvrir la tour.
- `14-umbryn-final.js` recopie le kit commun des trois parties, à réunir après la deuxième. Les plafonds du chapitre reçoivent ses compteurs, provisoirement, comme pour `13-umbryn.js`.

## Écarts avec la planche
- Sur écran large, le bras, la nuit, les éclairs et les ailes du Dragon vont jusqu'au bord ; la planche s'arrêtait à 960.
- La page de la planche n'est pas refabriquée : `partie3.js` a reçu les prises du jeu (`DIRECT`), sans effet sur elle.

## Pas fait
- Attaque 3, à 1,65 s : la gerbe de fils se retourne encore un peu sur elle-même.
- Esprits : lames de la Désenchaînée plus fines, cape accroupie, paume du Dragon devant son aile.
- Les trois fins (fil « menu, intro et fins »).
