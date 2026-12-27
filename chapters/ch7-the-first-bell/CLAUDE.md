# Chapitre VII · The First Bell (fiche)

Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Tout le chapitre : `docs/C7-FICHE.md`. Décision : `docs/decisions/2026-12-27-c7-montee-code.md`.
Tour fermée au public et à l'essai : ni dans `HUB_CH` ni dans `HUB_ESSAI`, et `FERMEES` (`build/build_site.py`) la retire de l'APK, de l'exécutable et de l'archive.

## État
- [x] Base, phase I (la montée, six salles), musiques du menu et de la phase I
- [ ] Passage animé d'une salle à l'autre (fondu pour l'instant)
- [ ] Phase II (le Premier), phase III (l'Umbryn) : blocs gris du modèle (`30-chantier`, `32-chantier-rendu`, `34-p2-boss`, `44-p3-boss`), à remplacer
- [ ] Menu, intro, fins, septième palier ; textes « À ÉCRIRE » (`70-texts`, `80-cine`)

## Où est quoi (`src/js/`)
- `10-montee.js` : les six salles, fabriqué par `ACORN=<dossier d'acorn> python3 tools/c7_montee.py` depuis `docs/planches/src-c7-*`. Jamais retouché à la main : changer la planche, ou un crochet de l'outil. Objet `C7M` : `entre(salle)`, `palier(c, heure, t, Q)`, `direct({...})`.
- `08-images.js` : le décor cuit de chaque salle (`images/N.webp`), chargé une salle d'avance, deux au plus en mémoire.
- `21-p1-tables.js` : temps, sons, voix (`M7T`, `M7M`, `P1S`, `P1V`). `22-montee.js` : le combat. `28-montee-rendu.js` : l'image, les dômes, l'aide visuelle.
- `74-flow.js` : menu, entrée, cartes, défaite, Épreuve ; commun aux trois phases. `S.m` n'existe qu'en phase I.

## Brancher une phase
1. Le dessin sort de la planche par un outil, comme `tools/c7_montee.py`.
2. Un fichier de tables et un de combat par phase ; `neuf(key, ph)` crée son état ; PV dans `LB.BOSS_OVERRIDE.ch7`.
3. Calques propres à la phase : `LB.mem.set(nom, {uses:['pN'], free})`. La montée rend les siens à chaque salle.
4. Sa ligne dans `FINS` (`tests/squelette-page.js`), `LIEN` et `CHAPITRES` (`tests/tenirs.js`), `tests/plan.js`.

## Tests
`ch7-p1.js easy|normal|hard` (robot : `ch7-robot.js`), `tenirs.js ch7`, `squelette.js ch7`, `texts.js ch7`, `calques-oubli.js ch7`.
