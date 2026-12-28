# Notes de travail (racine)

Règles : `AGENTS.md`. Principes : `docs/PRINCIPES.md`. Journaux archivés : `docs/archive/NOTES-2026-12-13-complet.md` (jusqu'au 13 déc.), `docs/archive/NOTES-journal-2026-12-09-20.md` (9 au 20 déc., noms de fichiers d'époque).

## Commandes
- Build : `python3 build/build_site.py` régénère `site/` (commité, reproductible, vérifié en CI). `build_chapter.py <id>` : un chapitre seul (version itch). `build_test.py` : copie de test à crochets `window.__t`, à lancer avant `smoke`, `input`, `audio`.
- Tests : choix et plafonds dans `AGENTS.md`. `errs []` attendu partout. Chromium : `PW_CHROMIUM=<chemin>`. Deux tests Playwright jamais en parallèle.
- C1, C2 : `node tests/smoke.js ch1|ch2`. C3 : `tests/ch3-p1.js`, `ch3-p2.js`, `ch3-p3.js` (smoke ne connaît pas le C3). C4 : `tests/ch4-p1.js`, `ch4-p2.js`, `ch4-p3.js`.
- Mesure sans console : `tests/mem-probe.js ch1|ch2|ch3`, `tests/soak-probe.js <ch> <phase|menu> [s]`, `tests/pause-still.js`, `tests/draw-cost.js chN menu|1|2|3`.

## Pièges connus
- Apostrophe dans une chaîne JS : `'S'il'` casse tout le jeu ; guillemets doubles.
- `src/parts.txt` d'un chapitre = ordre d'exécution (une seule IIFE), chaque morceau finit par un saut de ligne ; `@shared` y insère `shared/parts.txt`. Un changement dans `shared/` change tous les chapitres : régénérer `site/`.
- `build/strip.py` retire des sorties les lignes `//` entières et les blocs `/* */`, pas un `//` en fin de ligne : celui-là fait bouger `site/`.
- Deux PR qui touchent `site/` : la seconde reprend `main` et relance `build_site.py` (jamais de fusion à la main du HTML généré).
- Clés de sauvegarde `lb-…` par `LB.store` / `LB.key` ; texte `_('anglais','français')`.
- Le workflow Android copie `site/` entier (sans `site/src`) dans `www/`.
- CI : un push sur une PR brouillon ne lance rien ; `menu-layout.js` et `keys.js` peuvent être intermittents (une relance).
- Non vérifiés sur appareil : APK minifié avec CSP, pause/reprise audio native, latence audio Bluetooth.

## Journal
- 20 déc. 2026 : revue du dépôt (code mort, renvois de commentaires vers les fichiers renommés, scripts son Earshot retirés, docs de contexte allégées). Plan d'architecture et audit de rangement archivés (`docs/archive/docs/`).
- 22 déc. 2026 : contrôle après la refonte, planches remplacées dans `docs/archive/planches/` : docs/decisions/2026-12-22-controle-structure.md.

## 22 déc. · Son des transitions
Même recette aux quatre chapitres, réglée dans chaque `64-music.js` : docs/decisions/2026-12-22-transitions-son.md.

## 27 déc. 2026 · bruitages, contrôle lot 1
Baisse de la musique sous les voix : commune (`shared/js/12-audio.js`). Détail : docs/decisions/2026-12-27-sons-controle-lot1.md.

## 28 déc. 2026 · Nombre de coups
Facile raccourci dans les sept chapitres (C5 déjà dans la règle) ; C2 II Glas et C3 II dernier raccourcis en Normal et Difficile. Décision : `docs/decisions/2026-12-28-nombre-de-coups.md`. C7 : `42-facile.js` (liste raccourcie ou morceau de temps sauté).
