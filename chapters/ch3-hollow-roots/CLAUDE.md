# Chapitre III · Hollow Roots (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Recette de chapitre : `docs/RECETTES.md`. Textes : `docs/textes/ch3.md`.

## Boss et phases
- P1 la bande (`24-p1-boss`, `30-p1`), P2 l'agglomérat (`34-p2-boss`, `42-draw2`), P3 le Bois-Sourd : la souche, puis le cerf de bois (`32-p3`, `44-boss3`, `46-fx3` ; tenir à vortex).
- Phase III verrouillée tant que la I n'est pas finie (`unlocked()`, clé `lb-ch3-unl`).

## Fichiers (`src/js/`)
- Tables de timings : `06-tables.js` (`PULSE`, `DG`, `SP`, `DIFFS` sur `LB.BOSS_DIFF`). Rages : `39-rages`.
- DA : `12-da`, `60-da-scenes`. Dessin : `40-draw`, `42-draw2`. Effets : `38-fx`.
- Son : `62-music`, `64-sfx`. Ciné : `66-cine`. Flux et boucle : `72-flow`, `96-loop`.
- Ordre d'assemblage : `src/parts.txt`.

## Tests
`tests/ch3-p1.js`, `ch3-p2.js`, `ch3-p3.js`, `ch3-vortex.js`, `da-static.js`. Texte : `tests/announce.js`.

## Pièges
- Aucun héros, sort ni son copié : tout vient de `shared/`.
- Source modifiée : régénérer `site/ch3/` (`build_site.py`) et commiter.
- Planches validées dans `docs/planches/` : aucun graphique codé sans elles.
