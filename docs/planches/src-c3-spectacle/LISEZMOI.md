# C3 plus spectaculaire, planche animée (24 déc. 2026, validée par Kevin le 25 : « Yes absolute cinema »)

Huit scènes jouées sur le vrai jeu, avant et après. Aucun code de jeu modifié ; les films ne sont pas dans le dépôt.

- `build.py` : prend `site/ch3/index.html`, pose les accroches (`accroches.py`) et ajoute les scènes `s1` à `s6`. `python3 build.py <racine> page.html --essai`
- `filmer.js` : filme image par image. `node filmer.js page.html dossier naiss,_naiss 1080` (`_` devant : le jeu d'aujourd'hui)
- `assembler.py` : musiques et bruits du jeu, page pour téléphone (`page.html`). `python3 assembler.py dossier sortie`

Au codage : la forêt qui se referme et le Cerf sont à cuire en calques ; trois musiques de scène à recaler (naissance 11,4 s au lieu de 9,4 ; fin des Égarés 14,2 au lieu de 10,8 ; chute du chef 14 au lieu de 12,8). Les temps du combat ne changent pas.

## Plans et décor (retour de Kevin, 24 déc., 22 h 32 UTC)

- Fin des Égarés : le Veilleur est derrière, le bras de l'Égaré, plus proche de nous, passe devant lui et devant la lanterne, sans toucher ni son corps ni son visage (`FILM.heroDerriere`).
- Le décor garde les coups d'une scène à l'autre (`fin.js`, tables `DEG_`, `MARQ_`, `BOIS_`) : fentes du perdu ; arbres rompus et tour ébréchée au dernier contre du Chef ; dalles soulevées par la charge ; sol brûlé à celui de la Souche ; ses morceaux couchés par les sabots du Cerf, encore là au combat ; tour éventrée à l'outro. La forêt se referme de la même façon partout, puis se rouvre à la mort du Cerf.
- `degats3.js` vient de `src-contres-finaux` (fil des contres finaux). Deux ajouts ici : la brèche mord toute la corniche, et la lumière de la tour s'arrête à la brèche.
- Les fentes suivent les joints des dalles. Les troncs lointains restent derrière la tour et les arbres proches.

Au codage : garder ces états d'une phase à l'autre, et les poser aussi quand on entre directement en phase II ou III ; préparer les calques pendant les passages de phase.

## Forêt en Difficile (demande de Kevin, 25 déc., à juger)

`s7-difficile.js` : la même forêt, avec un vrai arbre de plus à chaque rage (`D7`, étape `et`), sur les côtés et derrière la tour, jamais entre le Veilleur et le boss. Le premier (`ARBRE_FEU`) est celui que la rage 2 des Égarés abat en feu ; sa souche reste jusqu'à la fin.
