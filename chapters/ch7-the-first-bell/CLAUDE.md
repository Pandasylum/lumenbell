# Chapitre VII · The First Bell (fiche)

Petits défauts connus : `docs/C7-DEFAUTS.md`. Règles : `AGENTS.md`. Journal : `NOTES.md`. Sons : `SONS.md`. Tout le chapitre : `docs/C7-FICHE.md`. Décision : `docs/decisions/2026-12-27-c7-montee-code.md`, `docs/decisions/2026-12-27-c7-premier-code.md`.
Tour fermée au public et à l'essai : ni dans `HUB_CH` ni dans `HUB_ESSAI`, et `FERMEES` (`build/build_site.py`) la retire de l'APK, de l'exécutable et de l'archive.

## État
- [x] Base, phase I (la montée, six salles), musiques du menu et de la phase I
- [x] Passage animé d'une salle à l'autre, puis au sommet (noir gardé en mouvement réduit)
- [x] Phase II (le Premier), lots 1 à 3 : ses quatre sorts, rage, ultime, percer, défaite, reprise ; lot 3 : Facile sans feinte, Difficile (parade, trois sorts, marteler), entrée et sortie; un contre de l’esprit par sort
- [x] Phase III (l'Umbryn), partie 1, lot 1 : six sorts en Normal, contres, défaite, reprise, entrée courte (`docs/decisions/2026-12-27-c7-umbryn-p1-code.md`)
- [x] Phase III, partie 3 : les huit attaques du final et le choix (`docs/decisions/2026-12-27-c7-umbryn-p3-code.md`)
- [x] Phase III, partie 1, lot 2 : rages, ultime, percer final (`docs/decisions/2026-12-27-c7-umbryn-p1-rages.md`)
- [x] Menu (le sommet vide sous la lune) et textes des trois phases
- [x] Phase III, partie 1, lot 3 : possession, Facile, Difficile (`docs/decisions/2026-12-27-c7-umbryn-p1-difficultes.md`)
- [x] Phase III, partie 2, lot 1 : le Premier à nos côtés, sept sorts (`docs/decisions/2026-12-27-c7-umbryn-p2-code.md`)
- [x] Phase III, partie 2, lot 2 : rages, ultime, voûte qui s'ouvre (`docs/decisions/2026-12-27-c7-umbryn-p2-rages.md`)
- [x] Phase III, partie 2, lot 3 : Facile et Difficile (`docs/decisions/2026-12-27-c7-umbryn-p2-difficultes.md`)
- [x] Intro et entrée de la phase I (`docs/decisions/2026-12-27-c7-intro-code.md`)
- [x] Trois fins et leurs musiques (`docs/decisions/2026-12-27-c7-fins-code.md`)
- [ ] Septième palier

## Où est quoi (`src/js/`)
- `09-pieces7.js` : les morceaux que les huit fichiers de dessin répétaient, une seule copie de chacun (`C7C.nom(...)` rend un exemplaire neuf), fabriqué par `ACORN=<dossier d'acorn> node tools/c7_doublons.js` (eslint-scope à côté d'acorn). `--deplie` remet tout en place, à lancer avant de retoucher un de ces fichiers, puis relancer sans option ; `--verif` contrôle (`docs/decisions/2026-12-29-c7-pieces-uniques.md`).
- `10-montee.js` : les six salles, né de `tools/c7_montee.py` et de `docs/planches/src-c7-*`. L'outil est gelé depuis le 29 décembre 2026 : ce fichier se retouche à la main, déplié. Objet `C7M` : `entre(salle)`, `palier(c, heure, t, Q)`, `direct({...})`.
- `08-images.js` : le décor cuit de chaque salle (`images/N.webp`), chargé une salle d'avance, deux au plus en mémoire.
- `21-p1-tables.js` : temps, sons, voix (`M7T`, `M7M`, `P1S`, `P1V`). `22-montee.js` : le combat. `28-montee-rendu.js` : l'image, les dômes, l'aide visuelle. `29-passage.js` : d'une salle à l'autre ; son dessin est `C7M.PS` (`docs/planches/src-c7-passage/passage.js`, à refabriquer avec `tools/c7_montee.py`).
- `10-kit7.js` : le kit que le Premier et l'Umbryn partagent, écrit une seule fois. Un seul outil refait les cinq fichiers : `ACORN=<dossier d'acorn> python3 tools/c7_kit.py`. `C7K_()` rend un exemplaire neuf par dessin : le texte est commun, jamais l'état (`docs/decisions/2026-12-27-c7-kit-commun.md`)
- `11-premier.js` : le Premier et le sommet, fabriqué par `tools/c7_kit.py` (crochets dans `tools/c7_premier.py`) depuis `docs/planches/src-c7-p2` (`--cuire` repeint `images/7` à `9.webp`). Jamais retouché à la main. Objet `C7P`. Une fonction appelée depuis le jeu s'ajoute à `APPELS` dans l'outil, sinon il l'enlève.
- `31-p2-tables.js` : temps et enchaînements (`P2T`, `P2S`, `P2H`). `33-premier.js` : le combat ; `S.p` n'existe pas en phase I, `S.p.F` est la suite que lit le dessin, `SOMMET` prête et rend les images. `34-p2-rages.js` : les rages (`S.p.R`, temps dans `P2R`). `35-premier-rendu.js` : l'image, la défaite. `36-premier-scenes.js` : l'entrée et la sortie (temps dans `P2E`).
- `13-umbryn.js` : l'Umbryn, les fils, les six sorts, fabriqué par `tools/c7_kit.py` (crochets dans `tools/c7_umbryn.py`) depuis `docs/planches/src-c7-p3` (`--cuire` repeint `images/10.webp`). Jamais retouché à la main. Objet `C7U`. `41-umbryn-tables.js` : temps et enchaînements (`P3T`, `P3S`, `P3H`). `43-umbryn.js` : ce que ce combat a de propre (fils, percer, marteler, rages, nœud de l'ultime) ; le reste est le moteur de `33-premier.js`. `45-umbryn-rendu.js` : l'image. `S.p` existe aux phases II et III, `SOMMET3` rend les images.
- `14-umbryn2.js` : la deuxième partie (sept sorts, bras de bête, plaies, rages, ultime), fabriqué de même (crochets dans `tools/c7_umbryn2.py`). Objet `C7D`. `46-umbryn2-tables.js` (`D3T`, `D3S`), `47-umbryn2.js`, `48-umbryn2-rendu.js` : ses temps, son combat, son image
- `40-parties.js` : les trois parties de la phase III (`S.part`, `PARTIES[n]`) ; enchaînement, PV, reprise. Une partie neuve s'y inscrit depuis son fichier de combat.
- `14-umbryn-final.js` : le final, fabriqué par `tools/c7_kit.py` (crochets dans `tools/c7_umbryn3.py`) depuis `docs/planches/src-c7-p3/partie3.js`. Jamais retouché à la main. Fabrique `C7F_`, objet `C7F`. `51-final-tables.js` : temps (`P3F`), choix (`P3C`), musique (`P3M`), toiles rendues (`P3V`). `53-final.js` : le combat et le choix. `55-final-rendu.js` : l'image. Test : `tests/ch7-p3-final.js`.
- `60-menu-dessin.js` : le sommet du menu, fabriqué par `ACORN=<dossier d'acorn> python3 tools/c7_menu.py` (`--cuire` repeint `images/menu.webp` et `menu-loin.webp`), jamais retouché à la main. Objet `C7N`. `61-menu-scene.js` : la scène, la fumée.
- `62-films-dessin.js` : l'intro, l'entrée de la phase I et les trois fins, fabriqué par `ACORN=<dossier d'acorn> python3 tools/c7_films.py` depuis `docs/planches/src-c7-films`. Jamais retouché à la main. `C7FI` est une fonction : `80-cine.js` la construit quand un film commence et la lâche, avec ses calques, quand il finit. `63-films.js` : chargement, entrée (`S.m.film`, `S.m.air`), raccord avec la première salle, ce qu'il faut pour une fin (`fin`). Plans, textes et bruits des fins : `FINS` (`80-cine.js`) ; une fin attend ses images à l'heure zéro, `FILM.heure()`.
- `74-flow.js` : menu, entrée, cartes, défaite, Épreuve ; commun aux trois phases. `S.m` n'existe qu'en phase I.

## Brancher une phase
1. Le dessin sort de la planche par un outil, comme `tools/c7_montee.py`.
2. Un fichier de tables et un de combat par phase ; `neuf(key, ph)` crée son état ; PV dans `LB.BOSS_OVERRIDE.ch7`.
3. Calques propres à la phase : `LB.mem.set(nom, {uses:['pN'], free})`. La montée rend les siens à chaque salle.
4. Sa ligne dans `FINS` (`tests/squelette-page.js`), `LIEN` et `CHAPITRES` (`tests/tenirs.js`), `tests/plan.js`.

## Tests
`ch7-p1.js easy|normal|hard` (robot : `ch7-robot.js`), `ch7-p2.js easy|normal|hard`, `ch7-p3.js easy|normal|hard`, `ch7-p3b.js easy|normal|hard` (deuxième partie), `ch7-fins.js` (du dernier choix au menu), `tenirs.js ch7`, `squelette.js ch7`, `texts.js ch7`, `calques-oubli.js ch7`.
