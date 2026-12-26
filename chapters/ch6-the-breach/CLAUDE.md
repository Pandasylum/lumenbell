# Chapitre VI · The Breach (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Décisions : `docs/decisions/2026-12-25-c6-p1-code.md`, `2026-12-26-c6-p2-code.md`.
Tour fermée au public (ni dans `HUB_CH` ni dans `HUB_ESSAI`) tant que le chapitre n'est pas fini.

## État
- [x] Base, phase I (le Doyen), ses deux scènes, palette, voix, musiques
- [x] Phase II (le Roi Spectral), en deux parties, ses trois scènes, voix, musiques
- [x] Phase III : en selle, à terre, le Monstre (`19-plans-p3`, `41-p3-tables`, test `ch6-p3.js`)
- [x] Intro, choix, deux fins (`80-cine`), menu (`61-menu-scene`) : docs/decisions/2026-12-25-c6-films-menu-code.md
- [x] Textes (`70-texts`) : plus aucun « À ÉCRIRE »

## Où est quoi (`src/js/`)
- `10` à `18` : dessins des planches (boss, lieux, contres, cassures), déjà là pour les trois phases. `19-plans-pN.js` : les sorts d'une phase ; un plan est une image en fonction du temps. `19-z` ferme le bloc (objet `C6`).
- `19-y-scenes.js` : fabriqué par `tools/c6_scenes.js` depuis la planche des cinématiques, jamais retouché à la main.
- `19-x-films.js` : intro, fins et rempart du menu, fabriqué par `tools/c6_films.js` (ce que chaque plan demande : `tools/c6_films_prep.js`).
- `20-combat.js` : le combat commun aux phases (horloge du plan, gestes, combos, rages, ultime, marteler, contre). `06-tables` : `COMBAT`. `21-p1-tables.js`, `31-p2-tables.js` : sorts, combos et sons d'une phase. `27-p1-scenes.js` : table des scènes.
- L'ordre des fichiers est celui de `src/parts.txt`.

## Brancher une phase
1. `19-plans-pN.js` sur le modèle de `19-plans-p1.js` ; `PLANS6` dans `19-z` ; `restes` dans `20-combat`.
2. `41-p3-tables.js` puis `TABLES[N]` ; scènes : `node tools/c6_scenes.js 6,7,…` et `SC[N]`.
3. Un lieu cuit par phase : `D6.init(n)` ; jeu `plans6-N`, rendu en quittant la phase. Les calques des scènes sont rendus pendant le combat.
4. Un raté va jusqu'au bout : `p.chute` (boule qui retombe sur lui), `vif.x` (jet qui déferle).

## Tests
`ch6-p1.js`, `ch6-p2.js` (`easy|normal|hard`, robot commun : `ch6-robot.js`), `tenirs.js ch6`, `squelette.js ch6`, `texts.js ch6`, `calques-oubli.js ch6`.
