# Chapitre I · Ember Bridge (fiche)

Référence de la série : le rendu, les valeurs et les timings du C1 font foi. Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Textes : `docs/textes/ch1.md`.

## Boss et phases
- P1 pont (`G`), P2 Fonderie (`Q`), P3 Clocher (`R`, `ringBell`, `FIN`).
- Cinématiques `SC` et `DRAW` ; difficulté sur `LB.BOSS_DIFF` (`shared/js/18-boss-diff.js`).

## Fichiers (`src/js/`)
- Cœur : `00-core`, `08-state`, `12-effects`, `84-loop`, `72-boot`.
- P1 : `16-p1-bridge-logic`, `20-p1-bridge-decor`, `32-p1-bridge-render`. P2 : `36`, `40`. P3 : `44` à `58`.
- Héros et boss : `24-hero-draw`, `28-boss-body`. UI et textes : `60-ui-menu`, `68-texts-ui`. Son : `04-audio-sfx`, `64-audio-music`. Cinés : `76`, `80`.
- Ordre d'assemblage : `src/parts.txt` (tout fichier doit y figurer).

## Tests
`node tests/smoke.js ch1` (attendu `errs []`), `tests/da-static.js` si graphique, `tests/keys.js` si clés. Texte : `tests/announce.js`.

## Pièges
- Un seul IIFE : tous les fichiers partagent la portée.
- Source modifiée : régénérer `site/` (`python3 build/build_site.py`) et commiter.
- Sauvegarde : clés `lb-ch1-…`, anciennes `eb-…` lues en repli ; ne rien renommer.
- Le moteur et le héros sont dans `shared/` : besoin = `DEMANDES.md`.
