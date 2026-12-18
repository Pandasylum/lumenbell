# Chapitre II · Silent Bells (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Cahier des charges : `chapters/ch2-silent-bells/CH2-SPEC.md`. Sons : `SONS.md`. Textes : `docs/textes/ch2.md`.

## Boss et phases
- Roi Rouille (`32-boss-rust-king`), Voix Creuse (`36-boss-hollow-voice`), Phare Noyé (`40` à `43`), forme 2 (`56-form2-render`, `68-form2-logic`).
- Numéros de phase internes ≠ affichés (voir `NOTES.md`, section Tests).

## Fichiers (`src/js/`)
- Cœur : `02-core` (clés, `DIFFS`), `12-hero-states`, `16-update`, `72-flow`, `96-loop`.
- Rythme : table `RHY` dans `64-prologue.js` ; sorts : table `SP`. Jamais de `d.sp` (le smoke échoue).
- Dessin : `20-draw-helpers`, `22-da-c2`, `24-backgrounds`, `28-hero-draw`. Cinés : `52` à `54`, `63`, `64`, `76`.
- Son : `04-audio-sfx`, `60-music`, `80-sfx-combat`. Textes : `88-lang`.
- Ordre d'assemblage : `src/parts.txt`.

## Tests
`node tests/smoke.js ch2`, `tests/trial.js ch2` (logique), `tests/texts.js` (texte), `tests/da-static.js` (graphique). `ch2-bot.js` seulement avec accord de Kevin.

## Pièges
- Retoucher une pièce de la tour change aussi l'Ancien.
- Source modifiée : `python3 build/build_site.py` et commiter `site/` ; chaque remplacement du build exige une occurrence unique.
- Plus d'écran de démarrage : les tests ouvrent le chapitre direct.
- PV, seuils, rages : `LB.BOSS_DIFF`, jamais recodés ici.
