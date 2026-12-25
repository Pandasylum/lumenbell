# Défauts visibles du C1, avant / après

Planche : `docs/planches/c1-defauts.html`. Construite par `python3 build.py ../c1-defauts.html` à partir de `site/ch1/index.html`, qui n'est jamais modifié.

- `accroches.py` : chaque texte du jeu remplacé, et par quoi. « Avant » est le jeu tel quel (`AV.on` faux).
- `casse.js` : la cassure du sol (méthode de `EL.fente`, `src-contres-rages/elements.js`) ; `saut.js`, `fissures.js`, `lave.js`, `premier.js` (lave du lac, gerbes, coulures, flocons : portés par la caméra), `tour.js`, `intro.js` : les onze scènes.
- `outils.js`, `barre.js` : repris de `src-c1-spectacle/` ; `page1.js` : lien avec la page.

Codée le 25 décembre (`docs/decisions/2026-12-25-c1-defauts.md`) : les textes d'`accroches.py` n'existent plus dans le jeu, la planche construite reste la référence et ne se reconstruit plus.
