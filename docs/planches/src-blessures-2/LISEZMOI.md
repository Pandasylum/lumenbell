# Sources des blessures v2 (C1 à C4)
Planches bâties sur `main` à 6e0e4d3 : la vraie page de `site/chN` avec les blessures glissées dedans. Le dépôt n'est jamais modifié.

- C1 : `python3 build_c1.py <dépôt> <page.html> <planche.html>`.
- C2 à C4 : `python3 build.py <dépôt> <nom> <page.html> <planche.html>`, nom : voix, ancien, fond, chef, egares, sentinelle, freres.
- `<nom>_corps.js` : pièces blessées, posture, choc et morceaux. `<nom>_patch.py` : points d'accroche dans le jeu. `<nom>_planche.js` : étapes et textes de la planche.
- Contrôles : `voir.js` et `voir3.js` (vignettes), `vif.js` (vraie page, vrais clics), `cout2.js` (temps par image), `sec.js` (la secousse doit retomber à zéro).

`window.__AV` vaut 1 pour la nouvelle version, 0 pour le jeu actuel : à retirer au codage.
