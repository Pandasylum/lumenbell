# Les ultimes et les rages fixes du Colosse (chapitre I, phases II et III)

Page : `docs/planches/c1-ultimes.html`. Validée par Kevin et codée dans le jeu le 27 décembre 2026 (`docs/decisions/2026-12-27-c1-ultimes-rages-fixes.md`). La page garde le jeu d'avant ; `tools/c1_ultimes.py` prend ses gestes ici.

`build.py` accroche le jeu d'AVANT ces ultimes : pour refaire la page, partir du `site/ch1/index.html` du 26 décembre 2026.
- `python3 build.py` : refait la page à partir de `site/ch1/index.html` et des outils du C7 (`src-c7-montee-combos`), lus sans être copiés. Chaque crochet doit se trouver une fois, sinon arrêt. `--nu fichier.html` : le combat seul, pour essayer.
- `outils.js` : rejouer le jeu image par image. `kit.js` : ratés, barre et masses de feu, communs aux deux ultimes. `p2.js` Fonderie, `p3.js` Clocher : gestes et temps en tête de fichier. `page1.js` : le jeu d'aujourd'hui joué sans faute, et l'échange avec la page. `planche.html` : la page (barres, boutons, phrases).
- Adresse directe : `#p2-1-0@4.7` = phase, difficulté (0 à 2), résultat (0 = réussi), instant ; `-auj` avant `@` = le jeu d'aujourd'hui.
- Feu et éclats : `LB.matiere`. Tornade : `LAVES.tornade`. Chaîne et marteau : ceux du Colosse du C7. Pas de côté : celui du jeu (`drawHero2`). Fins : celles du jeu, inchangées.
- Gestes : ceux du chapitre, un seul par phase. Fonderie = esquiver, Clocher = bloquer (`LB.hero.press(…,'dodge')` et `'block'`). La première version (tenir, relâcher, percer, feinte) a été écartée par Kevin le 27 décembre 2026 : « Chapitre 1, ligne bloqué ou esquive, donc ».
- Raté : 1 PV, la suite va au bout, le contre ne part pas, il recommence.
- Deux parties, deux ultimes (Kevin, 27 décembre 2026 : « À 2 parties, donc 2 ultimes ») : la Fonderie n'a qu'une vie, donc un ultime ; le Clocher en a deux. `p3a.js` = l'ultime de la première : les sorts du jeu, puis un vol neuf, scène de `RIP` qui mène le corps. La foudre du contre lui ronge ensuite les ailes.
- Rages fixes (même message) : `rages.js`, table `SUI`. Le jeu joue lui-même la liste, seul le tirage est remplacé. Toutes finissent par le coup de queue (« Sur garder le coup de queue à la fin de la rage ») : esquivé à la Fonderie, bloqué au Clocher. La seconde rage du Difficile, seconde partie, était déjà fixe : inchangée. La rage du pont aussi, elle n'est pas dans la page.
- Adresses : `p2`, `p3a`, `p3` les ultimes ; `r2`, `r3a`, `r3` les rages, avec `b` pour la seconde du Difficile. Exemple : `#r3ab-2-0@4`.
- Barre « Aujourd'hui » des rages et de l'ultime de la première partie : une suite parmi celles tirées au sort. Joueur sans parfait (`LB.parfait.T.k=0`), pour que la barre et l'image aient les mêmes temps.
