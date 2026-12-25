# C4 : défauts visibles repris (planche)

`node build.js` écrit `../c4-visibles.html` : le vrai jeu, plus les morceaux de ce dossier. « Avant » = le jeu d'aujourd'hui. Durées, gestes et PV inchangés.

| Fichier | Scène | À coder |
|---|---|---|
| `fente.js` (`FT`) | commun | une seule fois, dans `shared/js/23-fx-kit.js` (même dessin que `EL.fente` des contres) |
| `aileron.js` (`TOU`) | P3, lune avalée, 3,35 à 4,95 s | remplace `tour` ; taille, hauteur et ligne de mer viennent de la même distance |
| `deferlantes.js` (`DF`) | P1, dernier assaut | dessiné avant `gaps` ; la trace vit dans `F.casse` |
| `givre.js` (`GT`) | intro, plan 3 | pièce `giv`, peinte sous les feuilles, la main et l'encrier |
| `glace.js` (`GF`) | intro, plan 4 | l'ombre du requin passe sous le Veilleur |

`accroches.js` donne chaque point de branchement.

Mort de la Sentinelle : rien à coder. Jouée en vrai (rage 1, puis ultime), aucune pièce ne reste en l'air. Le défaut venait de l'outil de relecture, qui lançait l'ultime sans la rage 1.
