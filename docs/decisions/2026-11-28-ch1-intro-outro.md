# 2026-11-28 · `da/ch1-intro-outro` : intro et outro du Chapitre I, nouvelle direction artistique

Maquette validée : `docs/decisions/da/ch1-intro-outro.js` (fait foi pour les plans, durées, poses et l'ordre). Branche `da/ch1-intro-outro`.

## 1. Ce qui change
- `76-cine-intro.js` et `80-cine-outro.js` : les dessins des deux séquences sont ceux de la maquette. Les anciens tracés (silhouettes plates, décors de remplacement de l'outro) sont supprimés.
- Aides de dessin communes dans `DA` (en tête de `76-cine-intro.js`), reprises par l'outro. Le lecteur de la maquette (boutons, `__SON`, `__MAQ`) n'est pas repris : `LB.cine`, légendes, « Passer » et enchaînements sont inchangés.
- Aucun texte FR ou EN modifié, aucun mot ajouté à l'écran. Titre de fin d'intro : `LB.title` avec la ligne bilingue d'avant ; carton « à suivre » : `LB.nextCard`.
- Durées : intro 6 / 7 / 7 / **9,5** / **7,5** s (plans 4 et 5 allongés, comme la maquette, soit 37 s au lieu de 34 s) ; outro inchangée (9,5 / 6,5 / 9,5 / 8 / 6 / 7 s).
- Colosse de l'intro : vrai Colosse (`COLOSSE.draw`), chaîne continue, boule au poing, montée avec ses vrais bras (poses `K3_DOS`, `K3_CRI`).

## 2. Fluidité mobile
- Calques hors écran (ombre, teinte, liseré du Colosse) créés une seule fois, redimensionnés seulement si le canvas change ; tracés des crêtes mis en cache.
- La statue de pierre de l'outro est calculée une seule fois, au lancement de l'outro (`onStart`), avec le décor de la cloche, pas pendant le premier plan.
- Mouvement réduit : les secousses de l'intro (rupture, griffes, impact, cri) et le tremblement des Flèches sont coupés (`reduce`).

## 3. Son
Aucun nouveau fichier. Repères existants recalés sur les nouveaux temps du plan 4 : la rupture (`boom`) à 1,5 s, le rugissement (`roar`) au cri à 7,7 s, au lieu du couple placé à 45 % de l'ancien carton. Tintement de la lanterne (carton 3) et note d'ouverture de l'outro inchangés. Le son Earshot en jeu viendra ensuite (`ROADMAP.md`).

## 4. Périmètre et test
`shared/` et les règles de jeu non touchés. Builds régénérés (`build_chapter.py`, `build_site.py`). Test : `smoke` seul, une fois (`errs []`).

## 5. À valider
- Statue de l'outro cuite en 3× (maquette) : plus lourd en mémoire sur petit téléphone ; à confirmer au test mobile.
- Repères sonores : un `boom` à la rupture et le `roar` au cri, au lieu des deux ensemble.
