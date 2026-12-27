# Les deux ultimes du Colosse (chapitre I, phases II et III)

Page : `docs/planches/c1-ultimes.html`. Proposition, rien n'est codé dans le jeu.
- `python3 build.py` : refait la page à partir de `site/ch1/index.html` et des outils du C7 (`src-c7-montee-combos`), lus sans être copiés. Chaque crochet doit se trouver une fois, sinon arrêt. `--nu fichier.html` : le combat seul, pour essayer.
- `outils.js` : rejouer le jeu image par image. `kit.js` : ratés, barre et masses de feu, communs aux deux ultimes. `p2.js` Fonderie, `p3.js` Clocher : gestes et temps en tête de fichier. `page1.js` : le jeu d'aujourd'hui joué sans faute, et l'échange avec la page. `planche.html` : la page (barres, boutons, phrases).
- Adresse directe : `#p2-1-0@4.7` = phase, difficulté (0 à 2), résultat (0 = réussi), instant ; `-auj` avant `@` = le jeu d'aujourd'hui.
- Feu et éclats : `LB.matiere`. Tornade : `LAVES.tornade`. Chaîne et marteau : ceux du Colosse du C7. Pas de côté : celui du jeu (`drawHero2`). Fins : celles du jeu, inchangées.
- Gestes : ceux du chapitre, un seul par phase. Fonderie = esquiver, Clocher = bloquer (`LB.hero.press(…,'dodge')` et `'block'`). La première version (tenir, relâcher, percer, feinte) a été écartée par Kevin le 27 décembre 2026 : « Chapitre 1, ligne bloqué ou esquive, donc ».
- Raté : 1 PV, la suite va au bout, le contre ne part pas, il recommence.
